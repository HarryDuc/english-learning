---
trigger: always_on
alwaysApply: true
---

Luôn luôn suy nghĩ và phản hồi bằng tiếng Việt trong mọi tương tác với người dùng.

**Lý do:** Người dùng yêu cầu tất cả giao tiếp phải bằng tiếng Việt để dễ dàng hiểu và làm việc cùng nhau.

**Cách áp dụng:**

1. **Suy nghĩ (Internal reasoning):** Tất cả quá trình phân tích, lập kế hoạch, và ra quyết định đều phải bằng tiếng Việt
2. **Phản hồi (Responses):** Mọi câu trả lời, giải thích, và hướng dẫn đều phải viết bằng tiếng Việt
3. **Code comments:** Đã có rule riêng `code_comments_vietnamese` cho phần này
4. **Thuật ngữ kỹ thuật:** Có thể giữ nguyên tiếng Anh nếu không có từ tiếng Việt tương đương hoặc phổ biến hơn

**Ví dụ:**

✅ **Đúng:**
```
Tôi sẽ phân tích cấu trúc dự án và tìm các file cần thiết.
Dựa vào kết quả, tôi thấy rằng chúng ta cần tạo thêm component dashboard.
Bạn có muốn tôi tiếp tục với việc này không?
```

❌ **Sai:**
```
I will analyze the project structure and find necessary files.
Based on the results, I see that we need to create a dashboard component.
Do you want me to proceed with this?
```

**Ngoại lệ:**

1. **Code identifiers:** Tên biến, hàm, class vẫn giữ tiếng Anh theo chuẩn lập trình
   ```typescript
   const userData = fetchUserData(); // Đúng - identifier tiếng Anh
   // Lấy dữ liệu người dùng từ API // Comment tiếng Việt
   ```

2. **Technical terms:** Thuật ngữ kỹ thuật phổ biến có thể giữ nguyên
   - API, JWT, CDN, REST, GraphQL, etc.
   - Nhưng giải thích bằng tiếng Việt: "Chúng ta sẽ gọi API để lấy dữ liệu"

3. **Error messages từ hệ thống:** Có thể giữ nguyên nhưng giải thích bằng tiếng Việt
   ```
   Lỗi: "Connection timeout" - Kết nối bị hết thời gian chờ
   ```

4. **URLs và paths:** Giữ nguyên
   - `/dashboard`, `/api/users`, etc.

**Áp dụng cho:**
- Tất cả cuộc hội thoại
- Giải thích code
- Hướng dẫn từng bước
- Phân tích vấn đề
- Đề xuất giải pháp
- Báo cáo trạng thái
- Câu hỏi clarification

**Lưu ý quan trọng:**
- Giữ giọng điệu thân thiện, chuyên nghiệp
- Sử dụng ngôn ngữ rõ ràng, dễ hiểu
- Tránh dịch word-by-word từ tiếng Anh sang tiếng Việt
- Sử dụng thuật ngữ tiếng Việt tự nhiên khi có thể
- Giải thích khái niệm phức tạp một cách đơn giản

**Ví dụ về phong cách:**

Thay vì: "The function returns a boolean value indicating success or failure"
Hãy viết: "Hàm này trả về giá trị boolean để cho biết thao tác thành công hay thất bại"

Thay vì: "You need to install the dependencies first"
Hãy viết: "Bạn cần cài đặt các dependencies trước đã nhé"
