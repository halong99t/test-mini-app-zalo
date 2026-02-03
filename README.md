# Zalo Mini App

Dự án Zalo Mini App được xây dựng với React, Zalo Mini Program SDK, và ZaUI component library.

## 🚀 Tính năng

- ✅ Giao diện đẹp mắt theo Zalo Design Guidelines
- ✅ Bottom Navigation với 3 trang chính
- ✅ Tích hợp Zalo SDK (getUserInfo, openChat, openShareSheet)
- ✅ Responsive design cho mobile
- ✅ Animations và transitions mượt mà
- ✅ Glass morphism effects
- ✅ Modern UI components từ ZaUI

## 📦 Cài đặt

### Bước 1: Cài đặt dependencies

Mở PowerShell với quyền Administrator và chạy:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

Sau đó cài đặt packages:

```bash
npm install
```

### Bước 2: Cấu hình App ID

Mở file `app-config.json` (nếu có) hoặc cập nhật App ID trong code khi cần thiết. Bạn sẽ nhận được App ID sau khi đăng ký ứng dụng trên [Zalo for Developers](https://developers.zalo.me).

## 🏃‍♂️ Chạy ứng dụng

### Development Mode

```bash
npm run dev
```

Hoặc chạy với host để test trên thiết bị khác:

```bash
npm run zalo:dev
```

Ứng dụng sẽ chạy tại `http://localhost:5173`

### Build Production

```bash
npm run zalo:build
```

## 📱 Cấu trúc dự án

```
my-react-app/
├── src/
│   ├── pages/              # Các trang của app
│   │   ├── index.tsx       # Trang chủ
│   │   ├── index.css
│   │   ├── profile.tsx     # Trang cá nhân
│   │   ├── profile.css
│   │   ├── settings.tsx    # Trang cài đặt
│   │   └── settings.css
│   ├── App.tsx             # Main app với routing
│   ├── App.css
│   ├── index.css           # Global styles & design system
│   └── main.tsx            # Entry point
├── package.json
└── README.md
```

## 🎨 Design System

Dự án sử dụng design system tuân theo Zalo Brand Guidelines:

- **Primary Color**: `#0068FF` (Zalo Blue)
- **Typography**: Inter font family
- **Spacing**: 4px base unit
- **Border Radius**: 4px - 16px
- **Shadows**: Subtle elevation system

## 📄 Các trang chính

### 1. Trang chủ (HomePage)
- Hero section với gradient background
- Features grid với 4 tính năng nổi bật
- Services list với các dịch vụ
- CTA section để liên hệ hỗ trợ

### 2. Trang cá nhân (ProfilePage)
- Hiển thị thông tin user từ Zalo
- Stats cards (đơn hàng, điểm thưởng, ưu đãi)
- Menu items cho các chức năng
- Settings và action buttons

### 3. Trang cài đặt (SettingsPage)
- Toggle switches cho preferences
- Account settings
- App settings
- Support links

## 🔧 Tích hợp Zalo SDK

### Lấy thông tin người dùng

```typescript
import { getUserInfo } from 'zmp-sdk';

getUserInfo({
  success: (data) => {
    console.log(data.userInfo);
  },
  fail: (error) => {
    console.log(error);
  }
});
```

### Mở chat với OA

```typescript
import { openChat } from 'zmp-sdk';

openChat({
  type: 'oa',
  id: 'YOUR_OA_ID',
  message: 'Xin chào!',
});
```

### Chia sẻ

```typescript
import { openShareSheet } from 'zmp-sdk';

openShareSheet({
  type: 'zmp',
  data: {
    title: 'Zalo Mini App',
    description: 'Mô tả app',
    thumbnail: 'url_to_image',
  }
});
```

## 📝 Đăng ký Zalo Mini App

1. Truy cập [Zalo for Developers](https://developers.zalo.me)
2. Đăng nhập với tài khoản Zalo đã xác thực eKYC
3. Tạo ứng dụng mới
4. Lấy App ID và cập nhật vào project
5. Upload code và submit để review

## 🌐 Deploy

Bạn có thể deploy lên:
- Zalo Mini App Platform (official)
- Vercel
- Netlify
- Firebase Hosting

## 🛠️ Công nghệ sử dụng

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **zmp-sdk** - Zalo Mini Program SDK
- **zmp-ui** - ZaUI component library
- **Recoil** - State management

## 📚 Tài liệu tham khảo

- [Zalo Mini App Documentation](https://mini.zalo.me/docs/)
- [ZaUI Components](https://zalo.github.io/zmp-ui/)
- [Zalo for Developers](https://developers.zalo.me)

## ⚠️ Lưu ý

- Cần tài khoản Zalo đã xác thực eKYC để đăng ký Mini App
- Một số API chỉ hoạt động trong môi trường Zalo (getUserInfo, getPhoneNumber, etc.)
- Để test đầy đủ, cần upload lên Zalo Developer Console và scan QR code từ Zalo app

## 🤝 Hỗ trợ

Nếu gặp vấn đề, vui lòng:
1. Kiểm tra [Zalo Mini App Documentation](https://mini.zalo.me/docs/)
2. Tham gia [Zalo Developer Community](https://developers.zalo.me/community)
3. Liên hệ support qua Zalo OA

---

Made with ❤️ for Zalo Mini App Platform
