// ── 문의 저장: 문의 통합 대시보드(Railway)로 전송 ──
// 고객 문의는 대시보드 한 곳에만 저장됩니다. (파이어베이스 사용 안 함)
const DASHBOARD_URL_DEFAULT = 'https://talktalk-inbox-production.up.railway.app/webhook/lead/hb-home/eZrx7yEYWd0vOeZw';

async function sendToDashboard(env: any, clientIp: string, form: string, fields: { label: string; value: string }[]): Promise<{ ok: boolean; id?: number | null; duplicate?: boolean }> {
  const url = env?.DASHBOARD_WEBHOOK_URL || DASHBOARD_URL_DEFAULT;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Customer-IP': clientIp || '' },
      body: JSON.stringify({ form, page: 'https://홈밸런스.com', fields: fields.filter(f => f.value) }),
      signal: controller.signal,
    });
    const body = (await res.json().catch(() => ({}))) as any;
    if (!res.ok || !body.ok) {
      console.error('Dashboard save failed:', res.status, body?.reason || '');
      return { ok: false };
    }
    return { ok: true, id: body.id ?? null, duplicate: !!body.duplicate };
  } catch (e: any) {
    console.error('Dashboard save exception:', e?.message || e);
    return { ok: false };
  } finally {
    clearTimeout(timer);
  }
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

    const clientIp = context.request.headers.get('CF-Connecting-IP') || '';
    const pyeongVal = String(data.pyeong || '');
    const unitVal = data.areaUnit || '평';
    const form = data.source === 'insta' ? '인스타 견적' : '홈페이지 견적(네이버 광고)';
    const saved = await sendToDashboard(env, clientIp, form, [
      { label: '이름', value: String(data.customerName || '').trim() },
      { label: '연락처', value: String(data.phone || '') },
      { label: '지역', value: String(data.region || '') },
      { label: '서비스', value: String(data.serviceType || '') },
      { label: '평수', value: pyeongVal ? (pyeongVal.includes(unitVal) ? pyeongVal : `${pyeongVal}${unitVal}`) : '' },
      { label: '구조', value: String(data.dwellingInfo || '') },
      { label: '베란다', value: data.balconyCount ? String(data.balconyCount) : '' },
      { label: '추가서비스', value: Array.isArray(data.additionalServices) ? data.additionalServices.join(', ') : '' },
      { label: '희망일', value: String(data.preferredDate || data.desiredDate || '') },
      { label: '요청사항', value: String(data.content || '').trim() },
    ]);
    if (!saved.ok) throw new Error('dashboard save failed');
    const docId = saved.id ? String(saved.id) : `inq-${Date.now()}`;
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

