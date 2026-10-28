// Helper to sign JWT and get Google OAuth2 Access Token using Web Crypto API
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
    btoa(str).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");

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
  const binaryDerString = atob(pemContents.replace(/\s/g, ""));
  const binaryDer = new Uint8Array(binaryDerString.length);
  for (let i = 0; i < binaryDerString.length; i++) {
    binaryDer[i] = binaryDerString.charCodeAt(i);
  }

  const key = await crypto.subtle.importKey(
    "pkcs8",
    binaryDer.buffer,
    {
      name: "RSASSA-PKCS1-v1_5",
      hash: { name: "SHA-256" },
    },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    key,
    new TextEncoder().encode(unsignedJwt)
  );

  const signatureBase64Url = btoa(
    String.fromCharCode(...new Uint8Array(signature))
  )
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

async function saveInquiryToFirestore(env: Record<string, string>, data: any) {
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

export async function onRequestPost(context: { request: Request; env: Record<string, string> }) {
  const tRequestStart = Date.now();
  try {
    const env = context.env;
    const data = (await context.request.json()) as any;

    if (!data.customerName || typeof data.customerName !== "string" || !data.customerName.trim()) {
      return new Response(JSON.stringify({ success: false, message: "고객 성함을 입력해 주세요." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (!data.phone || typeof data.phone !== "string" || !/^[0-9-]+$/.test(data.phone) || data.phone.replace(/[^0-9]/g, "").length < 10) {
      return new Response(JSON.stringify({ success: false, message: "올바른 연락처 형식을 입력해 주세요." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const allowedServices = ["입주청소", "이사청소", "거주청소"];
    if (!data.serviceType || !allowedServices.includes(data.serviceType)) {
      return new Response(JSON.stringify({ success: false, message: "유효한 서비스 종류(입주청소, 이사청소, 거주청소)를 선택해 주세요." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (!data.region || !data.region.trim()) {
      return new Response(JSON.stringify({ success: false, message: "시공 지역을 선택해 주세요." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (!data.preferredDate || !data.preferredDate.trim()) {
      return new Response(JSON.stringify({ success: false, message: "시공 희망 날짜를 선택해 주세요." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const docId = await saveInquiryToFirestore(env, data);
    await sendRealtimeNotification(env, docId);
    const tTotal = Date.now() - tRequestStart;
    console.log(`[Server Timing] Total request lifecycle time: ${tTotal}ms`);

    return new Response(JSON.stringify({
      success: true,
      message: "문의가 성공적으로 접수되었습니다.",
      id: docId,
    }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("Inquiry submission error:", error?.message || error);
    return new Response(JSON.stringify({
      success: false,
      message: "서버 오류로 인해 문의 접수에 실패했습니다. 잠시 후 다시 시도해주세요.",
    }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

async function sendRealtimeNotification(env: Record<string, string>, inquiryId: string) {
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
