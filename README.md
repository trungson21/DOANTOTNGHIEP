# Hệ Thống CRM Bán Hàng (CRM Sales System)

## Giới thiệu
Đây là hệ thống sàn thương mại điện tử bán hàng mô hình EAV được xây dựng với mục tiêu quản lý sản phẩm, đơn hàng và khách hàng hiệu quả.

### Các công nghệ sử dụng

**Backend:**
*   Java 21
*   Spring Boot 3.2
*   JOOQ (Java Object Oriented Querying)
*   MySQL (Database)
*   MinIO (Object Storage)
*   JWT (Authentication)
*   Gradle

**Frontend:**
*   Node.js
*   React 19
*   Tanstack router
*   Tanstack query
*   Zustand
*   Shadcn/ui
*   TailwindCSS

**Infrastructure:**
*   Docker & Docker Compose

## 5 hình ảnh demo
*(Vui lòng chèn 5 hình ảnh demo của hệ thống vào bên dưới)*

### 1. Dashboard tổng quan
<img width="1917" height="916" alt="image" src="https://github.com/user-attachments/assets/a7fcb8af-45fe-4d46-a603-117f01e903f0" />

### 2. Quản lý khách hàng
<img width="1917" height="912" alt="image" src="https://github.com/user-attachments/assets/9f30ad2c-cdcb-4456-81e3-244d8c43dd28" />

### 3. Quy trình danh mục
<img width="1919" height="918" alt="image" src="https://github.com/user-attachments/assets/76839aa6-87e3-450f-bb02-8a57b00780e7" />

### 4. Quản lý sản phẩm
<img width="1919" height="914" alt="image" src="https://github.com/user-attachments/assets/2982808a-b1ef-4542-9284-0f76be121c14" />

### 5. Quản lý đơn hàng
<img width="1918" height="901" alt="image" src="https://github.com/user-attachments/assets/509cb916-0489-4eaa-91cd-514a2c225dea" />

## Hướng dẫn cài đặt

### Yêu cầu môi trường
Trước khi bắt đầu, hãy đảm bảo bạn đã cài đặt các công cụ sau:
*   **Java JDK 21**
*   **Node.js** (Phiên bản LTS mới nhất)
*   **Docker**

### Cài đặt và chạy ứng dụng

#### 1. Cài đặt Docker, MinIO, MySQL và Cơ sở dữ liệu cho hệ thống
ở thư mục chính chứa docker-compose.yml và chạy lệnh:

```bash
docker compose up -d
```

Đợi cho các container chạy thành công, sau đó truy cập vào MySQL và tạo database cho hệ thống.

#### 2. Backend
ở ngoài thư mục chính:

```bash
# Build project và generate JOOQ code
.\gradlew generateJooq

# Chạy ứng dụng Spring Boot
.\gradlew bootRun
```

#### 3. Frontend
chạy lệnh để vào thư mục frontend:

```bash
cd app/client
```

```bash
# Cài đặt các thư viện dependencies
npm install

# Chạy server development
npm run dev
```

Sau khi chạy thành công, truy cập ứng dụng tại địa chỉ được hiển thị trên terminal (thường là `http://localhost:5173`).

Để test đầy đủ chức năng, khi đăng ký một tài khoản người dùng mới, để tạo tài khoản admin đầu tiên hãy vào bảng cơ sở dữ liệu để phân lại role admin cho tài khoản đó. Lần sau có thể dùng tài khoản admin đó để phân lại role cho tài khoản khác.
