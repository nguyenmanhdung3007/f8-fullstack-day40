/**
 * FILE: services/address/services.js
 *
 * Đây là file định nghĩa các API service functions cho feature address.
 * Service layer tách biệt logic gọi API khỏi component và Redux.
 *
 * SERVICE LAYER LÀ GÌ?
 * - Tầng xử lý các API calls (HTTP requests)
 * - Tách biệt logic gọi API khỏi component và business logic
 * - Dễ test: có thể mock API calls
 * - Dễ maintain: đổi API endpoint chỉ cần sửa ở đây
 *
 * TẠI SAO CẦN SERVICE LAYER?
 * - Component không cần biết chi tiết API (endpoint, method, headers...)
 * - Có thể tái sử dụng API calls ở nhiều nơi
 * - Dễ test: mock service functions thay vì mock HTTP requests
 * - Dễ refactor: đổi cách gọi API chỉ cần sửa service
 */

import httpRequest from "@/utils/httpRequest";

// Import httpRequest - axios instance đã được cấu hình sẵn (baseURL, interceptors...)
// httpRequest đã có baseURL và interceptors, chỉ cần gọi method (get, post, put, delete)

/**
 * API SERVICE: getPosts
 *
 * Function này gọi API để lấy danh sách tỉnh/thành phố từ server.
 *
 * @returns {Promise<Object>} Promise trả về response từ API
 *
 * CÁCH HOẠT ĐỘNG:
 * - httpRequest.get("/address/posts") gọi GET request đến "/address/posts"
 * - URL đầy đủ sẽ là: baseURL + "/address/posts" = "https://api01.f8team.dev/api/address/posts"
 * - Interceptor trong httpRequest sẽ tự động trả về response.data
 *
 * CÁCH SỬ DỤNG:
 * ```js
 * const response = await getPosts();
 * // response đã là response.data từ interceptor
 * ```
 *
 * LỢI ÍCH:
 * - Tách biệt API logic khỏi component
 * - Dễ test: có thể mock function này
 * - Dễ refactor: đổi endpoint chỉ cần sửa ở đây
 * - Có thể thêm error handling, retry logic ở đây
 */

export async function getPosts() {
  // Gọi GET request đến endpoint "/address/posts"
  // httpRequest.get() trả về Promise, await để đợi response
  const response = await httpRequest.get("/posts");



  // Trả về response (đã được interceptor xử lý, chỉ còn response.data)
  return response;
}
