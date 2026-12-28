// Cấu hình kết nối cổng thanh toán & xác thực License Key tự động (Gumroad API)
// Sau khi tạo sản phẩm trên Gumroad ở Bước 5, điền Product ID và Link mua vào đây.

window.AURASHOT_CONFIG = {
  brandName: "AuraShot Studio",
  maxDevicesPerKey: 2, // Giới hạn cứng tối đa 2 thiết bị / 1 Key (chống chia sẻ lậu)

  // Cấu hình gói Key cho Web App
  webLicense: {
    // Gumroad Product ID (ví dụ: "AbCdEfGhIjKlMnOpQrStUv==")
    gumroadProductId: "",
    gumroadPermalink: "aurashot-web-pro",
    checkoutUrl: "https://gumroad.com",
    priceLabel: "$9"
  },

  // Cấu hình gói Key cho App (Chrome/Edge Extension & Desktop PWA)
  appLicense: {
    gumroadProductId: "",
    gumroadPermalink: "aurashot-app-pro",
    checkoutUrl: "https://gumroad.com",
    priceLabel: "$9"
  },

  // Cấu hình gói Combo All-in-One (Mở khóa cả Web + App)
  bundleLicense: {
    gumroadProductId: "",
    gumroadPermalink: "aurashot-bundle-pro",
    checkoutUrl: "https://gumroad.com",
    priceLabel: "$15"
  }
};
