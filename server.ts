import express from "express";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

// Helper to sign JWT and get Google OAuth2 Access Token using Web Crypto API (Node 18+)
async function getAccessToken(clientEmail: string, privateKeyPem: string): Promise<string> {
  const t0 = Date.now();
  const now = Math.floor(t0 / 1000);
  const header = { alg: "RS256", typ: "JWT" };
  const claimSet = {
    iss: clientEmail,
    scope: "https://www.googleapis.com/auth/datastore",
    aud: "https://oauth2.googleapis.com/token",
    exp: now + 3600,
    iat: now,
  };

  const base64UrlEncode = (str: string) =>
    Buffer.from(str).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");

  const unsignedJwt =
    base64UrlEncode(JSON.stringify(header)) +
    "." +
    base64UrlEncode(JSON.stringify(claimSet));

  const pemHeader = "-----BEGIN PRIVATE KEY-----";
  const pemFooter = "-----END PRIVATE KEY-----";
  let pemContents = privateKeyPem.trim();
  if (pemContents.startsWith(pemHeader)) {
    pemContents = pemContents.substring(pemHeader.length);
  }
  if (pemContents.endsWith(pemFooter)) {
    pemContents = pemContents.substring(0, pemContents.length - pemFooter.length);
  }
  const binaryDerString = Buffer.from(pemContents.replace(/\s/g, ""), "base64");

  const key = await globalThis.crypto.subtle.importKey(
    "pkcs8",
    binaryDerString.buffer,
    {
      name: "RSASSA-PKCS1-v1_5",
      hash: { name: "SHA-256" },
    },
    false,
    ["sign"]
  );

  const signature = await globalThis.crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    key,
    new TextEncoder().encode(unsignedJwt)
  );

  const signatureBase64Url = Buffer.from(signature)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  const signedJwt = unsignedJwt + "." + signatureBase64Url;

  const t1 = Date.now();
  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: signedJwt,
    }),
  });

  const t2 = Date.now();
  const tokenData = (await tokenRes.json()) as any;
  if (!tokenRes.ok || !tokenData.access_token) {
    throw new Error(tokenData.error_description || "Failed to obtain access token");
  }
  console.log(`[Server Timing] JWT sign: ${t1 - t0}ms, Google OAuth token fetch network roundtrip: ${t2 - t1}ms`);
  return tokenData.access_token;
}

async function saveInquiryToFirestore(env: Record<string, any>, data: any) {
  const tStart = Date.now();
  const projectId = env.FIREBASE_PROJECT_ID || env.VITE_FIREBASE_PROJECT_ID;
  const clientEmail = env.FIREBASE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error("Server configuration error: missing service account credentials.");
  }

  const tAuthStart = Date.now();
  const accessToken = await getAccessToken(clientEmail, privateKey);
  const tAuthEnd = Date.now();

  const nowIso = new Date().toISOString();

  const formattedService = `${data.serviceType}${data.additionalServices && data.additionalServices.length > 0 ? ` (+${data.additionalServices.join(", ")})` : ""}`;
  const pyeongVal = data.pyeong || "";
  const unitVal = data.areaUnit || "평";
  const pyeongWithUnit = pyeongVal ? (pyeongVal.includes(unitVal) ? pyeongVal : `${pyeongVal}${unitVal}`) : "";
  const formattedDwelling = data.dwellingInfo || (pyeongVal ? `${pyeongWithUnit}${data.balconyCount ? ` / 베란다 ${data.balconyCount}` : ""}` : "");

  const firestoreDoc = {
    fields: {
      customerName: { stringValue: data.customerName.trim() },
      phone: { stringValue: data.phone },
      phoneNumber: { stringValue: data.phone },
      serviceType: { stringValue: data.serviceType },
      service: { stringValue: formattedService },
      desiredService: { stringValue: formattedService },
      category: { stringValue: "residential" },
      region: { stringValue: data.region },
      pyeong: { stringValue: pyeongWithUnit || pyeongVal },
      pyeongNumber: { stringValue: pyeongVal },
      areaUnit: { stringValue: unitVal },
      area: { stringValue: pyeongWithUnit },
      size: { stringValue: pyeongWithUnit },
      dwellingInfo: { stringValue: formattedDwelling },
      balconyCount: { stringValue: data.balconyCount || "" },
      preferredDate: { stringValue: data.preferredDate || "" },
      desiredDate: { stringValue: data.preferredDate || data.desiredDate || "" },
      additionalServices: {
        arrayValue: {
          values: (data.additionalServices || []).map((s: string) => ({ stringValue: s })),
        },
      },
      content: { stringValue: data.content || "" },
      status: { stringValue: "new" },
      assignee: { stringValue: "담당 배정 대기" },
      memo: { stringValue: "온라인 견적신청 폼 접수 완료" },
      createdAt: { timestampValue: nowIso },
    },
  };

  const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/inquiries`;

  const tFsStart = Date.now();
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(firestoreDoc),
  });

  const tFsEnd = Date.now();
  const result = (await res.json()) as any;
  if (!res.ok) {
    throw new Error(result.error?.message || "Firestore write failed");
  }

  const nameParts = result.name?.split("/") || [];
  const docId = nameParts[nameParts.length - 1] || `inq-${Date.now()}`;
  console.log(`[Server Timing] Auth total: ${tAuthEnd - tAuthStart}ms, Firestore REST API write network roundtrip: ${tFsEnd - tFsStart}ms, Total server processing: ${tFsEnd - tStart}ms`);
  return docId;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  app.post("/api/inquiries", async (req, res) => {
    const tRequestStart = Date.now();
    try {
      const data = req.body;

      if (!data.customerName || typeof data.customerName !== "string" || !data.customerName.trim()) {
        return res.status(400).json({ success: false, message: "고객 성함을 입력해 주세요." });
      }

      if (!data.phone || typeof data.phone !== "string" || !/^[0-9-]+$/.test(data.phone) || data.phone.replace(/[^0-9]/g, "").length < 10) {
        return res.status(400).json({ success: false, message: "올바른 연락처 형식을 입력해 주세요." });
      }

      const allowedServices = ["입주청소", "이사청소", "거주청소"];
      if (!data.serviceType || !allowedServices.includes(data.serviceType)) {
        return res.status(400).json({ success: false, message: "유효한 서비스 종류(입주청소, 이사청소, 거주청소)를 선택해 주세요." });
      }

      if (!data.region || !data.region.trim()) {
        return res.status(400).json({ success: false, message: "시공 지역을 선택해 주세요." });
      }

      if (!data.preferredDate || !data.preferredDate.trim()) {
        return res.status(400).json({ success: false, message: "시공 희망 날짜를 선택해 주세요." });
      }

      const docId = await saveInquiryToFirestore(process.env, data);
      await sendRealtimeNotification(process.env, docId);
      const tTotal = Date.now() - tRequestStart;
      console.log(`[Server Timing] Total request lifecycle time: ${tTotal}ms`);

      return res.status(200).json({
        success: true,
        message: "문의가 성공적으로 접수되었습니다.",
        id: docId,
      });
    } catch (error: any) {
      console.error("Inquiry submission error:", error?.message || error);
      return res.status(500).json({
        success: false,
        message: "서버 오류로 인해 문의 접수에 실패했습니다. 잠시 후 다시 시도해주세요.",
      });
    }
  });

  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "spa",
  });
  app.use(vite.middlewares);

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

async function sendRealtimeNotification(env: Record<string, any>, inquiryId: string) {
  const secret = env.PUBLISH_SECRET;
  if (!secret) return;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3000);

  try {
    await fetch("https://homebalance-realtime.ondaclean91.workers.dev/publish", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${secret}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ type: "NEW_INQUIRY", id: inquiryId }),
      signal: controller.signal,
    });
  } catch (e) {
    console.error("Realtime notification error");
  } finally {
    clearTimeout(timeout);
  }
}

startServer();
