---
trigger: always_on
---

Always write code comments in Vietnamese (not English) for all code files in this project.

**Why:** User explicitly requested all code comments to be in Vietnamese for better team collaboration and understanding.

**How to apply:** When writing any code (new files, edits, refactoring), write all comments, JSDoc, TODO notes, and inline explanations in Vietnamese. This applies to:

- Single-line comments: `// Hàm xử lý đăng nhập`
- Multi-line comments: `/* Đây là comment nhiều dòng */`
- JSDoc comments: `/** @param {string} email - Email của người dùng */`
- TODO comments: `// TODO: Cần thêm validation cho form`
- Inline explanations in complex logic

English is only acceptable for:

- Code identifiers (variable names, function names, class names, etc.)
- Library/framework specific terms that don't have Vietnamese equivalents
- Technical terminology that is standard in the industry (e.g., API, JWT, CDN)

**Examples:**

✅ **Correct (Vietnamese comments):**
```typescript
// Kiểm tra xem người dùng đã đăng nhập chưa
if (!user.isAuthenticated) {
  return redirect('/login');
}

/**
 * Tính điểm trung bình của học viên
 * @param scores - Mảng điểm số của các bài kiểm tra
 * @returns Điểm trung bình từ 0-100
 */
function calculateAverageScore(scores: number[]): number {
  // Xử lý trường hợp mảng rỗng
  if (scores.length === 0) return 0;
  
  const total = scores.reduce((sum, score) => sum + score, 0);
  return total / scores.length;
}

// TODO: Thêm caching để cải thiện hiệu năng
const cachedData = await redis.get('course_list');
```

❌ **Incorrect (English comments):**
```typescript
// Check if user is logged in
if (!user.isAuthenticated) {
  return redirect('/login');
}

/**
 * Calculate average score for student
 * @param scores - Array of test scores
 * @returns Average score from 0-100
 */
function calculateAverageScore(scores: number[]): number {
  // Handle empty array case
  if (scores.length === 0) return 0;
  
  const total = scores.reduce((sum, score) => sum + score, 0);
  return total / scores.length;
}

// TODO: Add caching to improve performance
const cachedData = await redis.get('course_list');
```

**Special Cases:**

1. **Code within comments:** Keep code examples in their original language
   ```typescript
   // Sử dụng hàm map() để biến đổi dữ liệu
   const transformed = data.map(item => item.value);
   ```

2. **Error messages:** Can be in English if they're user-facing and the app supports multiple languages
   ```typescript
   throw new Error('Invalid credentials'); // Lỗi thông tin đăng nhập không hợp lệ
   ```

3. **Console logs for debugging:** Should be in Vietnamese
   ```typescript
   console.log('Đang tải danh sách khóa học...');
   console.error('Lỗi khi kết nối đến API:', error);
   ```

4. **Commit messages:** Should also be in Vietnamese when possible
   ```
   feat: Thêm chức năng đăng ký tài khoản mới
   fix: Sửa lỗi hiển thị progress bar trên mobile
   ```

**Applies to all file types:**
- TypeScript/JavaScript (.ts, .tsx, .js, .jsx)
- Python (.py)
- Java (.java)
- Any other programming language used in the project

**Note:** This rule ensures consistency across the entire E-learning platform codebase and makes it easier for Vietnamese-speaking team members to understand and maintain the code.
