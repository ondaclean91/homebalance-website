import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";

export async function onRequestPost(context: { request: Request; env: Record<string, string> }) {
  try {
    const env = context.env;
    const firebaseConfig = {
      apiKey: env.VITE_FIREBASE_API_KEY || env.FIREBASE_API_KEY,
      authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || env.FIREBASE_AUTH_DOMAIN,
      projectId: env.VITE_FIREBASE_PROJECT_ID || env.FIREBASE_PROJECT_ID,
      storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || env.FIREBASE_STORAGE_BUCKET,
      messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || env.FIREBASE_MESSAGING_SENDER_ID,
      appId: env.VITE_FIREBASE_APP_ID || env.FIREBASE_APP_ID,
    };

    const appInstance = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    const db = getFirestore(appInstance);

    const data = await context.request.json() as any;

    if (!data.customerName || !data.phone || !data.serviceType || !data.region) {
      return new Response(JSON.stringify({ 
        success: false, 
        message: "필수 입력 항목이 누락되었습니다." 
      }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const commercialServices = ["상가청소", "사무실청소", "매장청소"];
    const category = commercialServices.includes(data.serviceType) ? "commercial" : "residential";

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
      clientIp: context.request.headers.get("cf-connecting-ip") || "unknown",
    };

    const docRef = await addDoc(collection(db, "inquiries"), inquiryDoc);

    return new Response(JSON.stringify({
      success: true,
      message: "문의가 성공적으로 접수되었습니다.",
      id: docRef.id,
    }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("Cloudflare function inquiry error:", error);
    return new Response(JSON.stringify({
      success: false,
      message: "서버 오류로 인해 문의 접수에 실패했습니다.",
      error: error.message,
    }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
