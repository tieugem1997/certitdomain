# -*- coding: utf-8 -*-
"""Thêm 'tip' (mẹo nhớ tiếng Việt) cho câu 110-169 của deck CCAO-F.

Patch trực tiếp 3 file: <slug>-qa.json, <slug>-qa.js, <slug>-qa.md.
Chạy:  python add_tips_ccao.py <decks_dir>
"""
import json, re, sys, io
from pathlib import Path

SLUG = 'ccao-f'

# Mẹo nhớ cho từng câu (no -> tip). Viết kiểu "nhận diện bẫy" để nhớ nhanh.
TIPS = {
110: "Việc lặt vặt mà connector/tool không cần → **TẮT tạm thời, bật lại sau** (C). Bẫy: 'xóa vĩnh viễn' (D) hay 'dặn lại mỗi tin nhắn' (A) đều quá tay / quá rườm.",
111: "Use case 'được duyệt' = tổng hợp từ tài liệu **NỘI BỘ ĐÃ DUYỆT** (A feedback khách, E tài liệu đào tạo). Cứ đụng thăng chức (B), y khoa (C), pháp lý (D) → loại ngay.",
112: "Trước khi upload file cho Code Execution: **so policy phân loại dữ liệu** (A) + **gỡ/che trường nhạy cảm** (B). Mọi đáp án 'bỏ qua review vì gấp / vì sandbox' → sai.",
113: "Cải thiện workflow thực chất = **bỏ tài liệu chuẩn vào Project** (C) + **thêm bước kiểm tra chất lượng** (E). Đổi tên, gắn nhãn, sắp tiêu đề chỉ là đẹp vỏ → loại.",
114: "Custom instructions cho Project viết lách = yêu cầu CHUNG cho đầu ra: **giọng thương hiệu + tone** (A) + **cấu trúc + độ dài chuẩn** (E). Loại mấy thứ cá nhân/ngoài lề (gu riêng của ai đó, tin nhắn nội bộ).",
115: "Code Execution định kỳ: **chuẩn hóa format ĐẦU VÀO** (D) + **người rà ĐẦU RA theo sanity check** (B). Loại: bỏ human review (E), không document (C), format lung tung (A).",
116: "Chấm bài brief = **Đúng nguồn** (A) + **Đúng yêu cầu format/độ dài** (E). Không chấm theo 'word count ngành' (C) hay 'có đủ mục executive summary' (D).",
117: "Bảo trì Memory = **sửa/xóa entry lỗi thời + bổ sung thiếu** (C) + **backup trước khi sửa** (E). Loại mọi đáp án cực đoan: xóa sạch, tắt hẳn, để nguyên không đụng.",
118: "Prompt chuẩn cần **nhiệm vụ rõ ràng** (D) + **ngữ cảnh: đối tượng & mục tiêu** (E). Tone thân thiện, kể chuyện, liệt kê sản phẩm → không phải thành phần bắt buộc.",
119: "TRƯỚC khi cấp Connector: **IT đã duyệt vendor** (B) + **rõ phân loại dữ liệu & quyền dùng** (C). Migrate/train/decommission là việc SAU → loại. Dạng 'BEFORE' = chọn bước chuẩn bị, không chọn bước thi hành.",
120: "Ghép chiến lược–loại việc: **ý tưởng ban đầu → OPEN khám phá** (C); **báo cáo định kỳ theo schema cố định → TEMPLATE cứng** (E). Hai cặp đảo ngược (template cho ý tưởng, open cho pháp lý) là bẫy.",
121: "**Model MẠNH cho việc khó nhiều bước** (legal reasoning) (C); **model NHẸ cho việc lặp, cần nhanh** (FAQ) (E). Không chọn vì 'đắt nhất', không gán model nhẹ cho tổng hợp sâu.",
122: "TRƯỚC khi test model: **đặt chuẩn chất lượng/latency/lưu lượng** (A) + **chọn ứng viên theo hồ sơ yêu cầu** (C). Retest version mới, promote, sign-off là việc SAU → loại.",
123: "TRƯỚC khi viết tin stakeholder: **xác định nhóm người nhận + họ cần hiểu gì** (B) + **chốt sự kiện chính + giới hạn** (C). Archive/gửi/họp follow-up là việc SAU → loại.",
124: "Hội thoại dài: **nhắc lại ràng buộc & mục tiêu khi đổi chủ đề** (B) + **tổng kết định kỳ** (C). Loại: mở thread mới cho từng câu, nhảy chủ đề, không tóm tắt.",
125: "Số liệu MẬT chưa công bố = **Incognito** (E) hoặc **tắt Memory contribution** (B). Không bao giờ chọn 'để mặc định', 'bật Memory để tiện sau này'.",
126: "Context window: **ngăn nguồn bằng delimiter** (B) + **đặt tài liệu quan trọng gần đầu/cuối** (E). Loại: dán tất cả, lặp instruction 3 lần, trộn chung 1 khối.",
127: "TRƯỚC khi sửa workflow: **đo chất lượng/thời gian/chi phí hiện tại** (D) + **tìm bước gây lỗi nhiều nhất** (B). Báo lãnh đạo, deploy, viết SOP là việc SAU → loại.",
128: "Phân rã từ trên xuống: **mục tiêu tổng thể** (D) + **các giai đoạn chính** (B) trước; email/schedule chi tiết là việc sau. Loại: thí điểm, rollout, đàm ngân sách.",
129: "Project hợp lệ = thứ phục vụ TRỰC TIẾP việc đó: **format & kỳ vọng đối tượng** (A) + **kho policy hiện hành** (B). Tài liệu của việc khác (slide, hồ sơ khách, onboarding) → loại.",
130: "Connector an toàn = **đúng phạm vi team được duyệt** (B) + **read-only tới nguồn công khai** (D). Loại: hồ sơ nhân sự (A), payroll (E), cloud cá nhân trộn file riêng (C).",
131: "Rủi ro đạo đức LỚN = đụng quyền lợi con người: **quyết định việc làm không người chịu trách nhiệm** (A) + **đầu ra gây thiệt cho nhóm được bảo vệ** (E). Typo, lệch tone, lệch dấu gạch → nhỏ, loại.",
132: "Claude nhận việc **tổng hợp + nháp** (D literature review, E status update). Loại mọi việc Claude tự QUYẾT: phát hành press release (A), cam kết pháp lý (B), thăng chức (C).",
133: "Sở trường Claude = NGÔN NGỮ & TỔNG HỢP (C email theo tone/đối tượng, E executive summary). Không: real-time sensor (A), quyết định pháp lý (B), tính toán theo live market (D).",
134: "Nói về Claude với stakeholder: **nêu giới hạn & lỗi có thể xảy ra** (D) + **chỗ nào Claude hỗ trợ, chỗ nào người quyết** (E). Mọi câu tuyệt đối 'không bao giờ sai / không cần người' → sai.",
135: "TRƯỚC khi chấm điểm output: **tiêu chí đánh giá** (A) + **ngưỡng đạt/không đạt** (D). Promote, chuyển senior, ghi biên bản là việc SAU → loại.",
136: "Context window: **cắt bỏ thứ không liên quan** (D) + **chia mục rõ ràng** (E). Loại: dán nguyên thread email (C), nối tài liệu không dấu (B), tái dùng khối cũ không đổi (A).",
137: "Iteration prompt: **so với tiêu chí ban đầu xem có tốt hơn không** (B) + **mỗi lần chỉ sửa đúng 1 điểm yếu đã chẩn đoán** (C). Loại: resubmit y nguyên, 'thử mọi cách diễn đạt', 'càng lặp càng tốt'.",
138: "Tiêu chí Delegation = **việc có đảo ngược được không + hậu quả nếu sai** (A) + **có cần sáng tạo/đồng cảm/phán đoán của người không** (B). Loại tiêu chí lạc đề: độ phức tạp sơ đồ, chức vụ người làm, tuổi đời workflow.",
139: "Skill bên thứ ba: **đối chiếu danh sách Skill được duyệt** (A) + **xem kỹ quyền nó xin** (D). Không tin vì 'xuất hiện công khai' hay 'review tốt'.",
140: "Dữ liệu đưa vào prompt = đã **tẩy danh tính**: redacted (A) + anonymized (E). Loại mọi thứ có tên/ID/lương/hồ sơ cá nhân (B, C, D).",
141: "Output sai tone/độ chi tiết → **cho 1 mẫu chuẩn** (A) + **nêu tone + đối tượng cụ thể** (C). Loại: 'please do better', 'tăng temperature', 'resubmit nhiều lần chọn cái tốt nhất'.",
142: "Xử lý feedback = **hỏi lại khi feedback mơ hồ** (D) + **gắn từng feedback với thay đổi cụ thể** (E). Loại: nhét hết cả feedback mâu thuẫn (B), trì hoãn sang cycle sau (C), bảo vệ bản nháp (A).",
143: "TRƯỚC khi sinh concept campaign: **mục tiêu + chỉ số thành công** (B) + **giọng thương hiệu + đối tượng** (E). Chọn finalist, duyệt, lên lịch là việc SAU → loại.",
144: "Ghép feature–việc: **nhiều nguồn → long-context** (A); **tính toán nhiều bước → tool/calculator** (E). Loại: long-context cho 1 email ngắn, calculator để 'viết lại văn'.",
145: "Chia nhỏ request khi: **gói nhiều sản phẩm cho nhiều đối tượng** (A) + **phần sau chỉ đáng làm nếu phần trước đúng** (E). Prompt dài do nhiều background (C) KHÔNG phải lý do chia.",
146: "Brief có dẫn nguồn + sửa nhiều tuần: **Research mode (multi-step + citation)** (C) + **artifact để team sửa ngoài chat** (D). Loại: mail connector lấy fact (B), chat riêng mỗi đối thủ (E), copy-paste trong chat (A).",
147: "**Việc nhiều mà dễ → tier NHANH/RẺ** (C); **một việc rối cần đào sâu → tier SÂU, chấp nhận tốn quota** (B). Loại mọi đáp án dùng chung 1 tier.",
148: "Phân biệt tier: **SÂU = bài khó + tốn quota hơn** (A); **GIỮA = mặc định nhanh, đủ cho việc thường ngày** (D). Loại: 'chỉ khác văn phong', 'nhẹ = cùng độ sâu chỉ chậm hơn', 'lên tier là fix mọi câu trả lời hời hợt'.",
149: "Nghiên cứu thị trường: **Research mode + đối chiếu citation với nguồn** (B) + **nháp plan & câu hỏi mở để team tinh chỉnh** (E). Loại: tin số liệu vì 'nghe tự tin' (A), nhảy thẳng kết luận (C), giấu mục đích nghiên cứu (D).",
150: "Trình bày với người hoài nghi: **chỗ nào vẫn có người rà và vì sao** (B) + **số liệu đo được từ pilot** (D). Cấm hứa 'không bao giờ sai' (C), 'khỏi kiểm tra' (E).",
151: "Tài liệu ĐỔI HẰNG TUẦN → **Connector tới nguồn sống** (A); tài liệu BẤT BIẾN → **upload vào Project knowledge** (E). Loại: xóa bản gốc (B), upload 1 lần dùng cả năm (C), paste vào từng chat (D).",
152: "Feedback mơ hồ 'skip open risks' → **xin ví dụ cụ thể + nêu tên risk bị sót** (A) + **đối chiếu digest với shift log** (C). Chưa chẩn đoán xong thì đừng sửa instruction, đổi format, hay bắt chấm điểm.",
153: "Journey map: **AI đi** (persona + phạm vi: 2) → **đi qua đâu** (giai đoạn chính: 5) → **chạm vào đâu** (touchpoint: 1) → **đau ở đâu** (pain point: 3) → **vẽ tổng hợp** (4). Chuỗi 2-5-1-3-4 → A.",
154: "Chuyển sang chat mới: **tóm tắt trước** (2) → **gom tài liệu cần tái dùng vào Project** (3, 4) → **chat mới + dán tóm tắt** (1) → **làm tiếp** (5). Chuỗi 2-3-4-1-5 → B.",
155: "Sticky note → prompt: **việc gì** (3) → **cho ai + quyết định gì** (1) → **ngữ cảnh + ràng buộc** (5) → **yêu cầu output** (4) → **gửi** (2). Chuỗi 3-1-5-4-2 → C.",
156: "Ethics review: **ai bị ảnh hưởng** (3) → **soi công bằng/chính xác** (5) → **minh bạch cho ai** (1) → **xử lý/escalate** (4) → **lưu hồ sơ** (2). Chuỗi 3-5-1-4-2 → C.",
157: "Chấm business case: **tiêu chí TRƯỚC** (3) → **đọc trọn** (5) → **so nguồn + chủ đề** (1) → **ghi thiếu sót** (2) → **kết luận** (4). Chuỗi 3-5-1-2-4 → D.",
158: "Gỡ lỗi output: **đọc output tìm lỗi** (3) → **đối chiếu prompt** (4) → **giả thuyết** (1) → **đổi 1 thứ, quan sát** (2) → **ghi lại** (5). Chuỗi 3-4-1-2-5 → D.",
159: "Vòng feedback hằng tuần: **ghi feedback** (3) → **chọn 1-2 điều chỉnh** (1) → **chạy + so cycle trước** (2) → **ghi kết quả** (4) → **quyết định tiếp** (5). Chuỗi 3-1-2-4-5 → C.",
160: "Tích hợp vào workflow: **ghi hiện trạng** (2) → **chia việc người/Claude** (4) → **rõ input/output/hand-off** (5) → **thí điểm nhỏ** (1) → **cập nhật tài liệu** (3). Chuỗi 2-4-5-1-3 → A.",
161: "Soi brief đối thủ: **đọc trọn** (5) → **chỉ ra claim/số liệu cần kiểm** (4) → **đối chiếu nguồn** (1) → **ghi lại chỗ không có căn cứ** (3) → **quyết định** (2). Chuỗi 5-4-1-3-2 → D.",
162: "Tối ưu: **vẽ hiện trạng** (4) → **đo tìm nút thắt** (3) → **sửa đúng chỗ nghẽn** (1) → **thí điểm nhỏ** (5) → **triển khai rộng + ghi lại** (2). Chuỗi 4-3-1-5-2 → B.",
163: "Đánh giá use case: **tác động + hậu quả + đảo ngược được không** (3) → **dữ liệu gì, nhạy cảm không** (5) → **so policy + luật** (1) → **quyết định** (4) → **ghi lại** (2). Chuỗi 3-5-1-4-2 → D.",
164: "Gom yêu cầu: **gom + gán nhãn nguồn** (4) → **đưa Claude prompt trích xuất** (3) → **nhóm + cờ xung đột** (1) → **đối chiếu nguồn gốc** (2) → **chốt** (5). Chuỗi 4-3-1-2-5 → B.",
165: "Đánh giá vendor: **tiêu chí TRƯỚC → gom dữ liệu theo tiêu chí → chấm & xếp hạng**. Chỉ A đúng thứ tự; mọi đáp án chấm/xếp hạng trước đều sai.",
166: "Escalate? **hậu quả nếu sai** (1) → **rủi ro chất lượng output** (5) → **so ngưỡng escalate của tổ chức** (3) → **chọn dùng/sửa/escalate** (4) → **ghi lại** (2). Chuỗi 1-5-3-4-2 → C.",
167: "Chọn tier: **viết CHUẨN chất lượng TRƯỚC → chạy mẫu thật trên tier MẶC ĐỊNH → so chuẩn → chỉ đổi tier chỗ thiếu**. Chọn D; mọi đáp án chạy nhiều tier/cảm tính trước đều sai.",
168: "Khảo sát có tên/công ty: **check consent + policy TRƯỚC** → **gỡ danh tính không cần** → **chạy + rà trước khi phát hành** → **ghi chú đã gỡ gì**. Chỉ C bắt đầu bằng bước check consent → chọn C.",
169: "Tiết kiệm quota: **nghĩ trước cần gì → nạp đủ request + tài liệu ngay tin đầu → follow-up trong cùng chat → việc mới thì chat mới**. Chọn C.",
}

def patch_json(path):
    deck = json.loads(Path(path).read_text(encoding='utf-8'))
    n = 0
    for q in deck:
        if q.get('no') in TIPS:
            # chèn 'tip' ngay sau 'explanation' để giữ thứ tự key gọn
            newq = {}
            for k, v in q.items():
                newq[k] = v
                if k == 'explanation':
                    newq['tip'] = TIPS[q['no']]
            q.clear(); q.update(newq)
            n += 1
    Path(path).write_text(json.dumps(deck, ensure_ascii=False, indent=2), encoding='utf-8')
    return n

def patch_js(path):
    deck = json.loads(Path(str(path).replace('-qa.js', '-qa.json')).read_text(encoding='utf-8'))
    Path(path).write_text(
        'window.__PC_DECK_LAST__ = ' + json.dumps(deck, ensure_ascii=False, indent=1) + ';',
        encoding='utf-8')
    return len(deck)

def patch_md(path):
    lines = Path(path).read_text(encoding='utf-8').split('\n')
    out = []
    cur = None
    inserted = set()
    for ln in lines:
        m = re.match(r'^## Q(\d+) ·', ln)
        if m:
            cur = int(m.group(1))
        if cur in TIPS and ln.startswith('**Answer:**') and cur not in inserted:
            out.append(ln)
            out.append('')
            out.append('💡 **Mẹo nhớ:** ' + TIPS[cur])
            inserted.add(cur)
        else:
            out.append(ln)
    Path(path).write_text('\n'.join(out), encoding='utf-8')
    return len(inserted)

if __name__ == '__main__':
    base = Path(sys.argv[1] if len(sys.argv) > 1 else '.')
    d = base / SLUG
    print('json tips:', patch_json(d / f'{SLUG}-qa.json'))
    print('js  deck :', patch_js(d / f'{SLUG}-qa.js'))
    print('md  tips :', patch_md(d / f'{SLUG}-qa.md'))
    missing = set(range(110, 170)) - set(TIPS)
    print('thiếu tip cho:', missing or 'không có')
