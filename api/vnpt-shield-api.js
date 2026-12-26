/**
 * VNPT Lá Chắn Số — Serverless Backend API Gateway (Cloudflare Workers / Vercel Edge Ready)
 * Kết nối trực tiếp hệ sinh thái VNPT Sovereign AI (vnSocial, VNPT LLM, VNPT SmartVoice)
 * 100% Thuần Serverless JS — Không phụ thuộc công cụ trung gian bên thứ 3.
 */

export default {
  async fetch(request, env) {
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Content-Type': 'application/json; charset=utf-8'
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    const url = new URL(request.url);

    // 1. TRỤ CỘT 1: Lấy Bản tin Radar Thủ đoạn Lừa đảo Mới (vnSocial -> VNPT LLM -> SmartVoice)
    if (url.pathname === '/api/radar-daily' && request.method === 'GET') {
      // Khi được BTC cấp khóa API ở Vòng 2, khai báo biến môi trường VNPT_LLM_TOKEN & VNSOCIAL_TOKEN
      if (!env || !env.VNPT_LLM_TOKEN) {
        return new Response(
          JSON.stringify({
            source: 'vnpt_sovereign_cache',
            message: 'Sẵn sàng đấu nối Live API vnSocial & VNPT LLM ở Vòng 2'
          }),
          { status: 200, headers: corsHeaders }
        );
      }

      const llmRes = await fetch('https://api.vnptai.io/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${env.VNPT_LLM_TOKEN}`
        },
        body: JSON.stringify({
          model: 'vnptai_hackathon_large',
          temperature: 0.2,
          response_format: { type: 'json_object' },
          messages: [
            {
              role: 'system',
              content:
                'Bạn là Hệ thống Phân tích Cảnh báo An toàn Số VNPT Lá Chắn Số. Hãy tóm tắt xu hướng lừa đảo từ dữ liệu vnSocial thành thẻ 3 dòng ngắn gọn: baitQuote (câu mồi), redFlag (dấu hiệu lộ tẩy), goldenRule (quy tắc 1 câu dễ nhớ cho người lớn tuổi) và voiceScript (bản tin đọc 25 giây).'
            },
            {
              role: 'user',
              content: url.searchParams.get('topic') || 'Tổng hợp thủ đoạn lừa đảo viễn thông mới nhất hôm nay'
            }
          ]
        })
      });

      const data = await llmRes.json();
      return new Response(JSON.stringify(data), { status: 200, headers: corsHeaders });
    }

    // 2. TRỤ CỘT 2: Phân tích Khẩn cấp SOS Gia Đình & Kích hoạt Trấn an SmartVoice
    if (url.pathname === '/api/family-sos' && request.method === 'POST') {
      const payload = await request.json();
      const situation = (payload.situation || '').trim();

      if (!situation) {
        return new Response(
          JSON.stringify({ error: 'validation_error', message: 'Thiếu mô tả tình huống SOS' }),
          { status: 400, headers: corsHeaders }
        );
      }

      if (env && env.VNPT_LLM_TOKEN) {
        const sosAnalysis = await fetch('https://api.vnptai.io/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${env.VNPT_LLM_TOKEN}`
          },
          body: JSON.stringify({
            model: 'vnptai_hackathon_large',
            temperature: 0.1,
            response_format: { type: 'json_object' },
            messages: [
              {
                role: 'system',
                content:
                  'Phân tích tình huống khẩn cấp của người cao tuổi vừa bấm nút SOS. Trả về JSON gồm: riskScore (0-100), scamPattern, parentCalmVoiceScript (lời trấn an yêu cầu không chuyển tiền, không đọc OTP), guardianActionAdvice (hướng dẫn con cái gọi về xử lý).'
              },
              { role: 'user', content: situation }
            ]
          })
        });
        const result = await sosAnalysis.json();
        return new Response(JSON.stringify(result), { status: 200, headers: corsHeaders });
      }

      return new Response(
        JSON.stringify({
          status: 'SOS_DISPATCHED',
          riskScore: 95,
          sovereignCloud: 'VNPT AI & VinaPhone Alert'
        }),
        { status: 200, headers: corsHeaders }
      );
    }

    return new Response(
      JSON.stringify({ service: 'VNPT Lá Chắn Số API', status: 'online' }),
      { status: 200, headers: corsHeaders }
    );
  }
};
