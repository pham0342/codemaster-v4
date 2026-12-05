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
 * @returns {Promise<{message:string, original:string, suggestions:string[], sentenceBefore:string, sentenceAfter:string}[]>}
 */
export async function checkGrammar(text) {
  const body = new URLSearchParams({ text, language: 'en-US' });
  // Timeout cứng: nếu API treo (mạng chập chờn, server không phản hồi), fetch
  // không bao giờ tự reject — nút "Đang kiểm tra…" ở mission.js sẽ đứng mãi
  // nếu không có cái này. 8 giây là đủ cho một câu ngắn, không đủ để người
  // học cảm thấy bị chặn.
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`LanguageTool trả lỗi ${res.status}`);
  const data = await res.json();
  return (data.matches || []).map((m) => {
    const sentence = m.sentence || text;
    // offset trả về là vị trí trong toàn văn bản; quy về vị trí trong riêng câu chứa lỗi
    // để dựng câu điền khuyết — LanguageTool không trả offset-trong-câu trực tiếp nên tìm lại.
    const original = text.slice(m.offset, m.offset + m.length);
    const localIdx = sentence.indexOf(original);
    return {
      message: m.shortMessage || m.message || 'Có thể chưa tự nhiên ở đây',
      original,
      suggestions: (m.replacements || []).slice(0, 3).map((r) => r.value).filter(Boolean),
      sentenceBefore: localIdx >= 0 ? sentence.slice(0, localIdx).trim() : '',
      sentenceAfter: localIdx >= 0 ? sentence.slice(localIdx + original.length).trim() : '',
    };
  });
}
