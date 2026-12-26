# VNPT Lá Chắn Số

**VNPT AI Hackathon 2026 · Track 1: The Dreamer**

📑 [Xem slide bản PDF](SLIDE_VNPT_La_Chan_So.pdf)

## Slide trình bày

![Slide 1](slides/slide-01.png)

![Slide 2](slides/slide-02.png)

![Slide 3](slides/slide-03.png)

![Slide 4](slides/slide-04.png)

![Slide 5](slides/slide-05.png)

![Slide 6](slides/slide-06.png)

![Slide 7](slides/slide-07.png)

---

# Chi tiết ý tưởng

## 1. Thông Tin Chung

- **Tên giải pháp:** **VNPT Lá Chắn Số**
- **Đường đua (`Track`):** **Track 1 — The Dreamer**
- **Lĩnh vực ứng dụng:** **An toàn số cộng đồng & Bảo vệ tài chính hộ gia đình (BFSI / Hành chính công)**
- **Thông điệp trọng tâm:** *"Ứng dụng AI cảnh báo sớm thủ đoạn lừa đảo mỗi ngày và kết nối vòng tròn hỗ trợ khẩn cấp cho gia đình Việt trên hạ tầng số chủ quyền VNPT."*

---

## 2. Tóm Tắt Giải Pháp (~100 chữ)

**VNPT Lá Chắn Số** là ứng dụng di động giúp bảo vệ các gia đình Việt Nam (đặc biệt là người cao tuổi) trước nạn lừa đảo cuộc gọi, tin nhắn trực tuyến và **tin giả sức khỏe trên mạng xã hội**, vận hành trên hệ sinh thái **VNPT Sovereign AI**. Giải pháp tập trung giải quyết sâu hai khâu thiết yếu:
1. **Phòng ngừa sớm (`AI Scam & Health Radar`):** Kết nối **`vnSocial`**, **`VNPT LLM`** và **`VNPT SmartVoice`** để tự động phát hiện phương thức lừa đảo mới và **tin giả về thuốc/thực phẩm chức năng** trong 24 giờ, rút gọn thành thẻ cảnh báo 3 ý và phát thanh giọng nói 3 miền dễ tiếp nhận.
2. **Ứng cứu tức thì (`Family SOS Circle`):** Khi cha mẹ gặp cuộc gọi thao túng tâm lý hoặc định mua thuốc theo quảng cáo sai sự thật, chỉ 1 chạm nút SOS sẽ phát hướng dẫn xử lý an toàn tại chỗ và gửi cảnh báo thời gian thực kèm phân tích rủi ro sang máy con cái để can thiệp kịp thời.

---

## 3. Vấn Đề Thực Tiễn Cần Giải Quyết

1. **Thủ đoạn biến đổi liên tục:** Kẻ gian liên tục thay đổi kịch bản (mạo danh cổng dịch vụ công, ngân hàng cập nhật sinh trắc học, đơn vị giao vận, giả giọng nói Deepfake) làm vô hiệu hóa các danh sách chặn số cố định.
2. **Rào cản đọc hiểu ở người lớn tuổi:** Các văn bản cảnh báo dài trên báo chí khiến người cao tuổi ngại đọc chữ nhỏ, khó ghi nhớ dấu hiệu nhận biết cốt lõi.
3. **Thiếu kênh liên kết gia đình khi xảy ra sự cố:** Kẻ lừa đảo thường gây sức ép tâm lý và yêu cầu nạn nhân giữ bí mật để chuyển tiền nhanh, trong khi con cái ở xa không có công cụ nhận biết để hỗ trợ đúng lúc.

---

## 4. Kiến Trúc Giải Pháp & Hai Tình Huống Minh Họa Thực Tế

### A. Hai trụ cột chức năng chính
- **Trụ cột 1 — `AI Scam & Health Radar` (Bản tin & Phát thanh Cảnh báo Thủ đoạn mới + Tin giả Sức khỏe):**
  - `vnSocial` thu thập dữ liệu thảo luận công khai để phát hiện sớm các kịch bản lừa đảo tài chính và **các bài đăng/video quảng cáo thuốc gia truyền giả mạo bác sĩ, thực phẩm chức năng thổi phồng công dụng** nhắm vào người lớn tuổi.
  - `VNPT LLM` đối chiếu nguồn thông tin chính thống (Bộ Y tế, báo chí chính thống) để chuẩn hóa mỗi cảnh báo thành 3 dòng ngắn gọn: *(1) Nội dung lừa đảo/thổi phồng → (2) Dấu hiệu giả mạo → (3) Nguyên tắc xử lý*.
  - `VNPT SmartVoice` chuyển bản tin thành âm thanh 25 giây giọng Bắc – Trung – Nam. Con cái có thể gửi trực tiếp bản tin nhắc nhở lên màn hình máy cha mẹ chỉ với 1 chạm.
- **Trụ cột 2 — `Family SOS Circle` (Vòng tròn Hỗ trợ Gia đình tức thì):**
  - Tích hợp 2 chế độ hiển thị: Giao diện chữ lớn tối giản cho cha mẹ và giao diện quản lý an toàn cho người bảo hộ.
  - Khi cha mẹ bấm nút SOS (khi bị gọi đe dọa hoặc định chuyển tiền mua thuốc lạ), ứng dụng phát âm thanh hướng dẫn dừng giao dịch, đồng thời đẩy thông báo khẩn kèm phân tích của `VNPT LLM` sang điện thoại người thân.

### B. Ví dụ vận hành thực tế
- **Ví dụ 1 — Phòng ngừa chủ động & Chống tin giả sức khỏe (07:00 Sáng):** Khi xuất hiện đợt phát tán tin nhắn giả mạo ngân hàng yêu cầu cập nhật sinh trắc học hoặc **video AI cắt ghép hình ảnh bác sĩ quảng cáo "thuốc trị dứt điểm tiểu đường/xương khớp"**, `vnSocial` ghi nhận tín hiệu tăng vọt → `VNPT LLM` đối chiếu khuyến cáo Bộ Y tế, tạo thẻ cảnh báo ngắn → `SmartVoice` phát bản tin sáng nhắc trước cho phụ huynh. Nhờ nắm trước dấu hiệu, phụ huynh chủ động bỏ qua tin nhắn và quảng cáo sai sự thật.
- **Ví dụ 2 — Ứng cứu khẩn cấp SOS (14:30 Chiều):** Phụ huynh nhận cuộc gọi mạo danh cơ quan điều tra gây áp lực yêu cầu giữ bí mật và chuyển tiền xác minh. Thay vì làm theo, phụ huynh bấm **1 nút SOS** trên màn hình → Thiết bị phát lời nhắc ngắt cuộc gọi ngay tại chỗ và gửi cảnh báo thời gian thực tới điện thoại người con. Người con gọi lại xác minh trong vòng **60 giây**, ngăn chặn hoàn toàn giao dịch chuyển khoản trái phép.

---

## 5. Khai Thác Hệ Sinh Thái VNPT Sovereign AI

| Nền tảng VNPT AI | Ứng dụng trong giải pháp | Hiệu quả kỹ thuật & Bảo mật |
| :--- | :--- | :--- |
| **`vnSocial`** | Phát hiện sớm từ khóa, tên miền giả mạo và kịch bản lừa đảo đang tăng đột biến trên mạng xã hội. | Dữ liệu tiếng Việt bản địa cập nhật sát thực tế hàng ngày. |
| **`VNPT LLM`** | Rút gọn bản tin cảnh báo 3 dòng; phân loại kịch bản thao túng tâm lý và chấm mức độ khẩn cấp của tín hiệu SOS. | Tối ưu Token nhờ cơ chế lưu đệm (Cache) bản tin Radar dùng chung cho toàn bộ người dùng. |
| **`VNPT SmartVoice`** | Tổng hợp giọng đọc bản tin 3 miền (`TTS`) và hỗ trợ người cao tuổi mô tả nhanh tình huống bằng giọng nói (`STT`). | Xóa bỏ rào cản đọc chữ nhỏ cho nhóm người dùng lớn tuổi. |
| **`VNPT eKYC` & `VNPT Cloud`** | Định danh chính chủ khi liên kết vòng tròn gia đình; lưu trữ dữ liệu 100% tại trung tâm dữ liệu trong nước. | Đảm bảo an toàn thông tin và tuân thủ **Luật Bảo vệ dữ liệu cá nhân 2025 và Nghị định 356/2025/NĐ-CP**. |

---

## 6. Tính Khả Thi & Tiềm Năng Thương Mại Hóa

- **Triển khai nhanh & Cộng hưởng cùng VinaPhone:**
  - Giai đoạn đầu phát hành dưới dạng `Mobile App PWA` cài trực tiếp lên màn hình điện thoại không cần tải bộ cài nặng.
  - Giai đoạn mở rộng tích hợp thành Mini-App ngay trên ứng dụng **My VNPT**, tiếp cận trực tiếp hơn 30 triệu thuê bao **VinaPhone**.
- **Mô hình kinh doanh (`Freemium Telco VAS`):**
  - **Miễn phí (0đ):** Tính năng đọc và nghe bản tin cảnh báo Radar hàng ngày cho toàn bộ cộng đồng.
  - **Gói cước Gia đình (`15.000 – 25.000 VNĐ/tháng`):** Bảo vệ nhóm 4–5 thành viên gia đình kèm kênh tin nhắn SMS cảnh báo ưu tiên nội mạng VinaPhone ngay cả khi thiết bị mất kết nối Internet.
