// Cấu hình kết nối cổng thanh toán & xác thực License Key tự động (Gumroad API)
// Đã liên kết trực tiếp với cửa hàng Gumroad: tantrum46.gumroad.com

window.AURASHOT_CONFIG = {
  brandName: "AuraShot Studio",
  maxDevicesPerKey: 2, // Giới hạn cứng tối đa 2 thiết bị / 1 Key (chống chia sẻ lậu)

  // Gói Key cho Web App ($9)
  webLicense: {
    gumroadProductId: "P5qdsQ0uZ5zCd7QlnnmTlQ==",
    gumroadPermalink: "aurashot-web-pro",
    checkoutUrl: "https://tantrum46.gumroad.com/l/aurashot-web-pro",
    priceLabel: "$9"
  },

  // Gói Key cho Extension App ($9)
  appLicense: {
    gumroadProductId: "X1WyAHTOvJSvV7CJvliXDQ==",
    gumroadPermalink: "aurashot-app-pro",
    checkoutUrl: "https://tantrum46.gumroad.com/l/aurashot-app-pro",
    priceLabel: "$9"
  },

  // Gói Combo All-in-One: Mở khóa cả Web + Extension App ($15)
  bundleLicense: {
    gumroadProductId: "2kMseHFCaDE32DtA2661mg==",
    gumroadPermalink: "aurashot-bundle-pro",
    checkoutUrl: "https://tantrum46.gumroad.com/l/aurashot-bundle-pro",
    priceLabel: "$15"
  }
};
