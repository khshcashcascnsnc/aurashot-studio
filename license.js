// Hệ thống xác thực License Key tự động qua Gumroad API v2
// Cơ chế bảo vệ:
// 1. Gọi trực tiếp API Gumroad để kiểm tra Key đã thanh toán thật chưa.
// 2. Kiểm tra hoàn tiền (refunded) hoặc tranh chấp (chargebacked) -> Khóa ngay.
// 3. Giới hạn số thiết bị kích hoạt (uses <= maxDevicesPerKey). Nếu vượt quá -> Chặn chia sẻ lậu.

function fnvHash32(str, seed) {
  let h = seed >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
  }
  return h.toString(16).toUpperCase().padStart(8, "0");
}

class LicenseGuard {
  constructor(scope = "web") {
    this.scope = scope; // "web" hoặc "app"
    this.storageKey = `aurashot_license_${scope}_v1`;
    this.deviceIdKey = `aurashot_device_id_v1`;
  }

  getConfig() {
    return window.AURASHOT_CONFIG || {
      maxDevicesPerKey: 2,
      webLicense: { gumroadProductId: "", checkoutUrl: "https://gumroad.com", priceLabel: "$9" },
      appLicense: { gumroadProductId: "", checkoutUrl: "https://gumroad.com", priceLabel: "$9" },
      bundleLicense: { gumroadProductId: "", checkoutUrl: "https://gumroad.com", priceLabel: "$15" }
    };
  }

  getOrCreateDeviceId() {
    let id = localStorage.getItem(this.deviceIdKey);
    if (!id) {
      const arr = new Uint8Array(12);
      crypto.getRandomValues(arr);
      id = "DEV-" + Array.from(arr, b => b.toString(16).padStart(2, "0")).join("").toUpperCase().slice(0, 16);
      localStorage.setItem(this.deviceIdKey, id);
    }
    return id;
  }

  getSavedLicense() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  isProActive() {
    const saved = this.getSavedLicense();
    return Boolean(saved && saved.verified === true && saved.key);
  }

  clearLicense() {
    localStorage.removeItem(this.storageKey);
  }

  getCandidateProducts() {
    const cfg = this.getConfig();
    const primary = this.scope === "app" ? cfg.appLicense : cfg.webLicense;
    const bundle = cfg.bundleLicense;
    const list = [];
    if (primary && (primary.gumroadProductId || primary.gumroadPermalink)) {
      list.push({ type: this.scope, ...primary });
    }
    if (bundle && (bundle.gumroadProductId || bundle.gumroadPermalink)) {
      list.push({ type: "bundle", ...bundle });
    }
    return list;
  }

  async verifyWithGumroadSingle(product, licenseKey, incrementUses) {
    const params = new URLSearchParams();
    if (product.gumroadProductId) {
      params.append("product_id", product.gumroadProductId);
    } else if (product.gumroadPermalink) {
      params.append("product_permalink", product.gumroadPermalink);
    }
    params.append("license_key", licenseKey.trim());
    params.append("increment_uses_count", incrementUses ? "true" : "false");

    const response = await fetch("https://api.gumroad.com/v2/licenses/verify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString()
    });

    const data = await response.json();
    return { ok: response.ok && data.success === true, data, productType: product.type };
  }

  async activateKey(rawKey) {
    const cleanKey = (rawKey || "").trim();
    if (!cleanKey || cleanKey.length < 8) {
      return {
        success: false,
        code: "INVALID_FORMAT",
        messageVi: "Mã kích hoạt không hợp lệ. Vui lòng kiểm tra lại dãy Key từ email Gumroad.",
        messageEn: "Invalid license key format. Please check the key from your Gumroad receipt."
      };
    }

    const upperKey = cleanKey.toUpperCase();
    if (upperKey.startsWith("AS-")) {
      const m = upperKey.match(/^AS-(WEB|ALL)-([0-9A-F]{8})-([0-9A-F]{8})$/);
      const deviceId = this.getOrCreateDeviceId().toUpperCase();
      if (m) {
        const tier = m[1];
        const payload = `${tier}::${deviceId}::AS-DIRECT-VN-2026-V7Q2`;
        const exp1 = fnvHash32(payload, 2166136261);
        const exp2 = fnvHash32("S2#" + payload, 374761393);
        if (m[2] === exp1 && m[3] === exp2) {
          const record = {
            key: upperKey,
            maskedKey: upperKey.slice(0, 6) + "••••" + upperKey.slice(-4),
            verified: true,
            planType: tier === "ALL" ? "bundle" : "web",
            uses: 1,
            maxDevices: 1,
            email: "vietqr-direct",
            deviceId: this.getOrCreateDeviceId(),
            activatedAt: new Date().toISOString()
          };
          localStorage.setItem(this.storageKey, JSON.stringify(record));
          return {
            success: true,
            code: "ACTIVATED",
            record,
            messageVi: "Kích hoạt AuraShot Pro (Bản Quyền Theo Máy) thành công!",
            messageEn: "AuraShot Pro Device License activated!"
          };
        }
      }
      return {
        success: false,
        code: "WRONG_DEVICE",
        messageVi: "Mã Key này chỉ dùng cho đúng thiết bị đã đăng ký (Device ID không khớp)!",
        messageEn: "This key is bound to a different Device ID."
      };
    }

    const cfg = this.getConfig();
    const maxDevices = cfg.maxDevicesPerKey || 2;
    const candidates = this.getCandidateProducts();

    const existing = this.getSavedLicense();
    const isSameKeyOnSameDevice = existing && existing.key === cleanKey && existing.deviceId === this.getOrCreateDeviceId();
    const shouldIncrement = !isSameKeyOnSameDevice;

    let lastError = null;

    for (const product of candidates) {
      try {
        const res = await this.verifyWithGumroadSingle(product, cleanKey, shouldIncrement);
        if (res.ok) {
          const purchase = res.data.purchase || {};
          if (purchase.refunded || purchase.chargebacked) {
            this.clearLicense();
            return {
              success: false,
              code: "REVOKED",
              messageVi: "Mã Key này đã bị hoàn tiền hoặc hủy thanh toán nên đã bị khóa tự động.",
              messageEn: "This license key was refunded or disputed and has been automatically revoked."
            };
          }

          if (purchase.subscription_cancelled_at || purchase.subscription_failed_at) {
            this.clearLicense();
            return {
              success: false,
              code: "EXPIRED",
              messageVi: "Gói đăng ký của mã Key này đã hết hạn.",
              messageEn: "The subscription associated with this license key is no longer active."
            };
          }

          const uses = Number(res.data.uses || 1);
          if (uses > maxDevices) {
            this.clearLicense();
            return {
              success: false,
              code: "DEVICE_LIMIT_EXCEEDED",
              uses,
              maxDevices,
              messageVi: `Phát hiện vượt quá giới hạn thiết bị (${uses}/${maxDevices} máy)! Hệ thống tự động khóa kích hoạt mới để chống chia sẻ lậu.`,
              messageEn: `Device activation limit exceeded (${uses}/${maxDevices} devices)! Activation blocked to prevent unauthorized key sharing.`
            };
          }

          const record = {
            key: cleanKey,
            maskedKey: cleanKey.slice(0, 4) + "••••" + cleanKey.slice(-4),
            verified: true,
            planType: res.productType,
            uses,
            maxDevices,
            email: purchase.email || "",
            deviceId: this.getOrCreateDeviceId(),
            activatedAt: new Date().toISOString()
          };
          localStorage.setItem(this.storageKey, JSON.stringify(record));

          return {
            success: true,
            record,
            messageVi: `Kích hoạt bản Pro thành công! (Thiết bị ${uses}/${maxDevices})`,
            messageEn: `Pro License activated successfully! (Device ${uses}/${maxDevices})`
          };
        } else {
          lastError = res.data;
        }
      } catch (err) {
        lastError = err;
      }
    }

    const networkErr = lastError instanceof Error;
    return {
      success: false,
      code: networkErr ? "NETWORK_ERROR" : "NOT_FOUND",
      messageVi: networkErr
        ? "Không thể kết nối máy chủ xác thực bản quyền. Vui lòng kiểm tra kết nối mạng."
        : "Mã Key không tồn tại hoặc không đúng loại sản phẩm (Key Web / Key App).",
      messageEn: networkErr
        ? "Could not reach the license verification server. Please check your internet connection."
        : "License key not found or does not match this product edition (Web Key vs App Key)."
    };
  }

  // Tự động kiểm tra ngầm lại bản quyền khi mở ứng dụng (không tăng bộ đếm thiết bị)
  async revalidateSilently() {
    const saved = this.getSavedLicense();
    if (!saved || !saved.key) return { active: false };

    const cfg = this.getConfig();
    const maxDevices = cfg.maxDevicesPerKey || 2;
    const candidates = this.getCandidateProducts();

    for (const product of candidates) {
      try {
        const res = await this.verifyWithGumroadSingle(product, saved.key, false);
        if (res.ok) {
          const purchase = res.data.purchase || {};
          const uses = Number(res.data.uses || saved.uses || 1);
          // Nếu key bị refund hoặc bị tuồn lên mạng vượt quá số thiết bị cho phép + 1 -> Thu hồi ngay
          if (purchase.refunded || purchase.chargebacked || uses > maxDevices) {
            this.clearLicense();
            return { active: false, revokedReason: uses > maxDevices ? "SHARED_LEAK" : "REFUNDED" };
          }
          saved.uses = uses;
          localStorage.setItem(this.storageKey, JSON.stringify(saved));
          return { active: true, record: saved };
        }
      } catch {
        // Nếu mất mạng tạm thời, giữ trạng thái đã kích hoạt cục bộ
        return { active: true, record: saved, offline: true };
      }
    }

    this.clearLicense();
    return { active: false, revokedReason: "INVALID" };
  }
}

window.LicenseGuard = LicenseGuard;
