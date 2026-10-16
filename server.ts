import express from "express";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";

dotenv.config();

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY || process.env.FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN || process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID || process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET || process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID || process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID || process.env.FIREBASE_APP_ID,
};

const appInstance = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(appInstance);

async function startServer() {
  const app = express();
  app.use(express.json());

  // API endpoint for inquiries
  app.post("/api/inquiries", async (req, res) => {
    try {
      const data = req.body;
      
      // 1. Validate required fields
      if (!data.customerName || !data.phone || !data.serviceType || !data.region) {
        return res.status(400).json({ 
          success: false, 
          message: "필수 입력 항목(성함, 연락처, 서비스 종류, 지역)이 누락되었습니다." 
        });
      }

      // 2. Determine category (residential vs commercial)
      const commercialServices = ["상가청소", "사무실청소", "매장청소"];
      const category = commercialServices.includes(data.serviceType) ? "commercial" : "residential";

      // 3. Prepare document for Firestore
      const inquiryDoc = {
        customerName: data.customerName.trim(),
        phone: data.phone,
        phoneNumber: data.phone,
        serviceType: data.serviceType,
        service: data.service || data.serviceType,
        category: category,
        region: data.region,
        pyeong: data.pyeong || "",
        dwellingInfo: data.dwellingInfo || "",
        balconyCount: data.balconyCount || "",
        preferredDate: data.preferredDate || "",
        additionalServices: data.additionalServices || [],
        content: data.content || "",
        status: "new",
        assignee: "담당 배정 대기",
        memo: data.memo || "온라인 견적신청 폼 자동 접수",
        createdAt: serverTimestamp(),
        receivedAt: new Date().toISOString(),
        clientIp: req.headers["x-forwarded-for"] || req.socket.remoteAddress || "unknown",
      };

      const docRef = await addDoc(collection(db, "inquiries"), inquiryDoc);

      return res.status(200).json({
        success: true,
        message: "문의가 성공적으로 접수되었습니다.",
        id: docRef.id,
      });
    } catch (error: any) {
      console.error("Error saving inquiry to Firestore:", error);
      return res.status(500).json({
        success: false,
        message: "서버 오류로 인해 문의 접수에 실패했습니다. 잠시 후 다시 시도해주세요.",
        error: error.message,
      });
    }
  });

  // Vite middleware for frontend development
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

startServer();
