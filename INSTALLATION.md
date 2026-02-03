# Hướng dẫn cài đặt và chạy Zalo Mini App

## ⚠️ Vấn đề PowerShell Execution Policy

Nếu bạn gặp lỗi khi chạy `npm install`:

```
npm : File C:\Program Files\nodejs\npm.ps1 cannot be loaded because running scripts is disabled on this system.
```

### Giải pháp:

**Cách 1: Mở PowerShell với quyền Administrator**

1. Nhấn `Windows + X`
2. Chọn "Windows PowerShell (Admin)" hoặc "Terminal (Admin)"
3. Chạy lệnh:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

4. Nhập `Y` để xác nhận
5. Sau đó chạy:

```powershell
cd C:\Users\Admin\Desktop\my-react-app
npm install
```

**Cách 2: Sử dụng Command Prompt (CMD)**

1. Mở Command Prompt (không cần quyền Admin)
2. Chạy:

```cmd
cd C:\Users\Admin\Desktop\my-react-app
npm install
```

**Cách 3: Bypass cho một lần**

```powershell
powershell -ExecutionPolicy Bypass -Command "npm install"
```

## 📦 Các bước cài đặt

### 1. Cài đặt dependencies

```bash
npm install
```

Lệnh này sẽ cài đặt:
- `zmp-sdk` - Zalo Mini Program SDK
- `zmp-ui` - ZaUI component library  
- `recoil` - State management
- `react-router-dom` - Routing
- Và các dependencies khác

### 2. Chạy development server

```bash
npm run dev
```

Hoặc để chạy với host (test trên thiết bị khác):

```bash
npm run zalo:dev
```

### 3. Mở trình duyệt

Truy cập: `http://localhost:5173`

## 🎯 Kiểm tra kết quả

Sau khi chạy thành công, bạn sẽ thấy:

✅ **Trang chủ** với:
- Hero section gradient xanh Zalo
- 4 feature cards với icons
- Services list
- CTA buttons

✅ **Bottom Navigation** với 3 tabs:
- Trang chủ
- Cá nhân  
- Cài đặt

✅ **Trang cá nhân** với:
- Avatar và thông tin user
- Stats cards
- Menu items

✅ **Trang cài đặt** với:
- Toggle switches
- Settings groups

## 🔧 Nếu vẫn gặp lỗi

### Lỗi: Cannot find module 'zmp-ui'

Đảm bảo đã chạy `npm install` thành công. Nếu vẫn lỗi, thử:

```bash
npm install --force
```

### Lỗi: Port 5173 already in use

```bash
npm run dev -- --port 3000
```

### Lỗi TypeScript

Các lỗi TypeScript về `zmp-ui` và `zmp-sdk` sẽ biến mất sau khi cài đặt dependencies.

## 📱 Test trên Zalo

Để test đầy đủ trên Zalo app:

1. Đăng ký app tại [developers.zalo.me](https://developers.zalo.me)
2. Lấy App ID
3. Upload code lên Zalo Developer Console
4. Scan QR code từ Zalo app

## 🚀 Bước tiếp theo

Sau khi chạy thành công, bạn có thể:

1. ✏️ Tùy chỉnh nội dung trong các file `src/pages/*.tsx`
2. 🎨 Thay đổi màu sắc trong `src/index.css`
3. ➕ Thêm trang mới trong `src/pages/`
4. 🔧 Tích hợp API backend của bạn
5. 📦 Deploy lên Zalo Mini App Platform

---

**Cần hỗ trợ?** Hãy cho tôi biết nếu bạn gặp bất kỳ vấn đề nào!
