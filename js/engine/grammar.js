/* ==========================================================================
   grammar.js — kiểm tra ngữ pháp/chính tả câu tiếng Anh người học tự viết,
   qua LanguageTool public API (miễn phí, không cần API key).

   Đây là gợi ý, không phải cổng chặn: bất biến §5.1 "không có gì chặn người
   học" — nút "Tiếp tục" ở mission.js chỉ cần đủ số từ, không cần hết lỗi
   ngữ pháp. Nếu mạng lỗi hoặc rate-limit, coi như bỏ qua, người học vẫn học
   bình thường (đúng tinh thần §17: AI/backend ngừng thì lesson vẫn chạy).
   ========================================================================== */

const ENDPOINT = 'https://api.languagetool.org/v2/check';

/**
 * @param {string} text
 * @returns {Promise<{message:string, original:string, suggestions:string[]}[]>}
 */
export async function checkGrammar(text) {
  const body = new URLSearchParams({ text, language: 'en-US' });
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });
  if (!res.ok) throw new Error(`LanguageTool trả lỗi ${res.status}`);
  const data = await res.json();
  return (data.matches || []).map((m) => ({
    message: m.shortMessage || m.message || 'Có thể chưa tự nhiên ở đây',
    original: text.slice(m.offset, m.offset + m.length),
    suggestions: (m.replacements || []).slice(0, 3).map((r) => r.value).filter(Boolean),
  }));
}
