// AuraShot Studio — Core Interactive Engine + Bilingual UI + License Enforcement

(function () {
  const guard = new window.LicenseGuard("web");

  // 12 Studio Gradients (First 4 Free, Next 8 Pro)
  const BACKGROUNDS = [
    { id: "aurora", name: "Cyber Aurora", pro: false, stops: ["#4f46e5", "#7c3aed", "#06b6d4"] },
    { id: "sunset", name: "Sunset Glow", pro: false, stops: ["#f97316", "#ec4899", "#8b5cf6"] },
    { id: "ocean", name: "Deep Ocean", pro: false, stops: ["#0f172a", "#1e3a8a", "#0284c7"] },
    { id: "slate", name: "Clean Carbon", pro: false, stops: ["#18181b", "#27272a", "#3f3f46"] },
    { id: "emerald", name: "Emerald Luxe", pro: true, stops: ["#064e3b", "#10b981", "#14b8a6"] },
    { id: "hyper", name: "Hyper Cotton", pro: true, stops: ["#ec4899", "#8b5cf6", "#38bdf8"] },
    { id: "gold", name: "Royal Amber", pro: true, stops: ["#451a03", "#d97706", "#fde68a"] },
    { id: "crimson", name: "Velvet Ruby", pro: true, stops: ["#4c0519", "#e11d48", "#fb7185"] },
    { id: "neon", name: "Matrix Neon", pro: true, stops: ["#052e16", "#16a34a", "#a3e635"] },
    { id: "frost", name: "Arctic Glass", pro: true, stops: ["#bae6fd", "#e0e7ff", "#f5d0fe"] },
    { id: "midnight", name: "Midnight SaaS", pro: true, stops: ["#020617", "#312e81", "#4c1d95"] },
    { id: "peach", name: "Warm Flamingo", pro: true, stops: ["#ffedd5", "#fda4af", "#c084fc"] }
  ];

  const I18N = {
    vi: {
      nav_studio: "Trình thiết kế",
      nav_app: "Tải Extension App",
      nav_pricing: "Mua License Key",
      install_pwa: "Cài Web App",
      hero_badge: "Web Studio + Chrome Extension App • Bảo mật bằng License Key",
      hero_title: "Biến ảnh chụp màn hình & đoạn code thành khung ảnh triệu view trong 3 giây",
      hero_sub: "Dán ảnh (Ctrl+V), vẽ mũi tên chú thích, làm mờ thông tin nhạy cảm và xuất ảnh 4K sắc nét cho bài đăng mạng xã hội, tài liệu & landing page.",
      hero_try: "Xem trước giao diện",
      hero_buy: "🔑 Mua License Key Mở Khóa ($9)",
      lbl_mode: "Chế độ tạo ảnh",
      mode_img: "Ảnh chụp",
      mode_code: "Khung Code",
      mode_card: "Thẻ Social",
      lbl_source: "Nguồn ảnh (Kéo thả hoặc Ctrl+V)",
      btn_upload: "Tải ảnh lên từ máy",
      btn_sample: "Ảnh mẫu",
      lbl_code: "Nội dung mã nguồn",
      lbl_card: "Nội dung thẻ thông báo",
      lbl_bg: "Màu nền Studio",
      lbl_frame: "Khung cửa sổ",
      lbl_ratio: "Tỉ lệ khung hình",
      lbl_padding: "Viền lề (Padding)",
      lbl_radius: "Bo góc (Radius)",
      lbl_shadow: "Độ sâu bóng đổ",
      lbl_brand: "Chữ ký thương hiệu riêng",
      lbl_tools: "Công cụ vẽ lên ảnh:",
      tool_move: "Xem",
      tool_arrow: "↗ Mũi tên",
      tool_box: "▢ Khung nhấn",
      tool_blur: "▦ Che mờ thông tin",
      btn_copy: "Copy ảnh 4K vào Clipboard",
      btn_export_pro: "✦ Xuất ảnh 4K Ultra HD (Cần License Key)",
      ext_title: "AuraShot Extension App — Chụp mọi trang web chỉ với 1 cú click (Bản quyền)",
      ext_desc: "Thanh toán trên Gumroad để nhận ngay gói cài đặt Extension (.zip) kèm mã App License Key mở khóa độc quyền (tối đa 2 máy).",
      btn_dl_ext: "🛒 Mua Extension App + Key ($9)",
      btn_buy_app_key: "✦ Mua Combo Web + App ($15)",
      price_title: "Chọn Gói Mã Kích Hoạt (License Key)",
      price_sub: "Thanh toán an toàn 1 lần duy nhất • Tự động nhận mã Key ngay lập tức • Giới hạn bảo mật tối đa 2 thiết bị / Key.",
      one_time: "/ mua 1 lần trọn đời",
      btn_buy_web: "Mua Key cho Web ($9)",
      btn_buy_bundle: "Mua Combo Key Web + App ($15)",
      btn_buy_app: "Mua Key cho App ($9)",
      have_key_q: "Bạn đã mua và nhận được mã License Key từ Gumroad?",
      enter_key_now: "Bấm vào đây để nhập mã kích hoạt →",
      modal_title: "Kích hoạt bản quyền AuraShot Pro",
      btn_verify_key: "Xác thực & Mở khóa Pro ngay",
      free_pill: "🔒 ĐANG KHÓA • Nhập Key",
      pro_pill: "✓ ĐÃ MỞ KHÓA PRO"
    },
    en: {
      nav_studio: "Studio Editor",
      nav_app: "Extension App",
      nav_pricing: "Buy License Key",
      install_pwa: "Install App",
      hero_badge: "Web Studio + Chrome Extension App • License-Key Protected",
      hero_title: "Turn rough screenshots & code into studio-grade visuals in 3 seconds",
      hero_sub: "Paste screenshots (Ctrl+V), draw callout arrows, redact sensitive data, and export crisp 4K visuals for social media, docs & product launches.",
      hero_try: "Live Preview",
      hero_buy: "🔑 Buy License Key ($9)",
      lbl_mode: "Content Mode",
      mode_img: "Screenshot",
      mode_code: "Code Card",
      mode_card: "Social Card",
      lbl_source: "Image Source (Drop or Ctrl+V)",
      btn_upload: "Upload Image",
      btn_sample: "Sample",
      lbl_code: "Source Code Snippet",
      lbl_card: "Announcement Card Content",
      lbl_bg: "Studio Background",
      lbl_frame: "Window Frame",
      lbl_ratio: "Aspect Ratio",
      lbl_padding: "Outer Padding",
      lbl_radius: "Corner Radius",
      lbl_shadow: "Shadow Depth",
      lbl_brand: "Custom Brand Signature",
      lbl_tools: "Annotate:",
      tool_move: "View",
      tool_arrow: "↗ Arrow",
      tool_box: "▢ Highlight",
      tool_blur: "▦ Redact / Blur",
      btn_copy: "Copy 4K Image to Clipboard",
      btn_export_pro: "✦ Export 4K Ultra HD (License Key Required)",
      ext_title: "AuraShot Extension App — 1-Click Live Webpage Capture (Licensed Edition)",
      ext_desc: "Purchase on Gumroad for instant automated delivery of the Extension installer (.zip) + your personal App License Key (max 2 devices).",
      btn_dl_ext: "🛒 Buy Extension App + Key ($9)",
      btn_buy_app_key: "✦ Buy Web + App Bundle ($15)",
      price_title: "Choose Your License Key Edition",
      price_sub: "One-time payment • Instant automated license delivery via Gumroad • Protected up to 2 devices per key.",
      one_time: "/ one-time lifetime",
      btn_buy_web: "Buy Web Pro Key ($9)",
      btn_buy_bundle: "Buy Web + App Bundle Key ($15)",
      btn_buy_app: "Buy App Pro Key ($9)",
      have_key_q: "Already received your License Key from Gumroad?",
      enter_key_now: "Click here to activate your key →",
      modal_title: "Activate AuraShot Pro License",
      btn_verify_key: "Verify & Unlock Pro Now",
      free_pill: "🔒 LOCKED • Enter Key",
      pro_pill: "✓ PRO UNLOCKED"
    }
  };

  const state = {
    lang: "vi",
    mode: "image", // image | code | card
    bgId: "aurora",
    frame: "macos-dark",
    ratio: "auto",
    padding: 64,
    radius: 16,
    shadow: 70,
    customBrand: "",
    tool: "none", // none | arrow | box | blur
    annotations: [],
    drawing: null,
    uploadedImage: null
  };

  const canvas = document.getElementById("studioCanvas");
  const ctx = canvas.getContext("2d");

  // Generate crisp built-in sample dashboard image on an offscreen canvas
  function createSampleDashboardImage() {
    const off = document.createElement("canvas");
    off.width = 920;
    off.height = 540;
    const c = off.getContext("2d");

    // Background
    c.fillStyle = "#0f172a";
    c.fillRect(0, 0, off.width, off.height);

    // Header
    c.fillStyle = "#1e293b";
    c.fillRect(28, 26, 864, 58);
    c.fillStyle = "#f8fafc";
    c.font = "bold 20px Segoe UI, sans-serif";
    c.fillText("Revenue & Conversion Overview", 48, 62);

    c.fillStyle = "#10b981";
    c.font = "bold 14px Segoe UI, sans-serif";
    c.fillText("+38.4% MoM ▲", 765, 60);

    // 3 Metric Cards
    const cards = [
      { label: "Gross Sales", val: "$14,820", sub: "312 Pro Keys sold", color: "#8b5cf6" },
      { label: "Active Devices", val: "584", sub: "99.4% valid licenses", color: "#06b6d4" },
      { label: "Conversion Rate", val: "6.8%", sub: "Free → Pro Upgrade", color: "#10b981" }
    ];

    cards.forEach((card, idx) => {
      const x = 28 + idx * 296;
      const y = 104;
      c.fillStyle = "#1e293b";
      roundRect(c, x, y, 272, 128, 12);
      c.fill();

      c.fillStyle = card.color;
      c.fillRect(x, y + 18, 4, 34);

      c.fillStyle = "#94a3b8";
      c.font = "600 14px Segoe UI, sans-serif";
      c.fillText(card.label, x + 20, y + 36);

      c.fillStyle = "#ffffff";
      c.font = "bold 32px Segoe UI, sans-serif";
      c.fillText(card.val, x + 20, y + 78);

      c.fillStyle = "#64748b";
      c.font = "13px Segoe UI, sans-serif";
      c.fillText(card.sub, x + 20, y + 106);
    });

    // Chart Area
    c.fillStyle = "#1e293b";
    roundRect(c, 28, 254, 864, 256, 14);
    c.fill();

    c.fillStyle = "#cbd5e1";
    c.font = "600 15px Segoe UI, sans-serif";
    c.fillText("Daily License Activations (Last 12 Days)", 50, 288);

    const bars = [38, 52, 49, 68, 74, 65, 90, 106, 98, 124, 138, 156];
    bars.forEach((h, i) => {
      const bx = 56 + i * 68;
      const by = 478 - h;
      const grad = c.createLinearGradient(bx, by, bx, 478);
      grad.addColorStop(0, "#38bdf8");
      grad.addColorStop(1, "#6366f1");
      c.fillStyle = grad;
      roundRect(c, bx, by, 40, h, 7);
      c.fill();
    });

    return off;
  }

  let sampleCanvas = createSampleDashboardImage();

  function roundRect(context, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    context.beginPath();
    context.moveTo(x + radius, y);
    context.arcTo(x + w, y, x + w, y + h, radius);
    context.arcTo(x + w, y + h, x, y + h, radius);
    context.arcTo(x, y + h, x, y, radius);
    context.arcTo(x, y, x + w, y, radius);
    context.closePath();
  }

  // Render content onto target canvas (supports scale = 1 for Free or scale = 2.5 for 4K Pro)
  function renderScene(targetCanvas, scaleFactor, forceWatermark) {
    const isPro = guard.isProActive();
    const showFreeWatermark = forceWatermark !== undefined ? forceWatermark : !isPro;

    // Determine inner content dimensions
    let innerW = 900;
    let innerH = 540;

    if (state.mode === "image") {
      const src = state.uploadedImage || sampleCanvas;
      const maxW = 960;
      const ratio = src.width / src.height;
      innerW = Math.min(maxW, Math.max(480, src.width));
      innerH = Math.round(innerW / ratio);
    } else if (state.mode === "code") {
      const lines = (document.getElementById("codeTextarea").value || "").split("\n");
      innerW = 780;
      innerH = Math.max(230, 74 + lines.length * 30);
    } else if (state.mode === "card") {
      innerW = 780;
      innerH = 390;
    }

    const frameHeaderH = state.frame === "none" || state.frame === "glass" ? 0 : 42;
    const cardW = innerW;
    const cardH = innerH + frameHeaderH;

    let totalW = cardW + state.padding * 2;
    let totalH = cardH + state.padding * 2;

    if (state.ratio !== "auto") {
      const [rw, rh] = state.ratio.split(":").map(Number);
      const targetRatio = rw / rh;
      if (totalW / totalH < targetRatio) {
        totalW = Math.round(totalH * targetRatio);
      } else {
        totalH = Math.round(totalW / targetRatio);
      }
    }

    targetCanvas.width = Math.round(totalW * scaleFactor);
    targetCanvas.height = Math.round(totalH * scaleFactor);

    const c = targetCanvas.getContext("2d");
    c.save();
    c.scale(scaleFactor, scaleFactor);

    // 1. Draw Studio Gradient Background
    const bgObj = BACKGROUNDS.find(b => b.id === state.bgId) || BACKGROUNDS[0];
    const bgGrad = c.createLinearGradient(0, 0, totalW, totalH);
    bgGrad.addColorStop(0, bgObj.stops[0]);
    bgGrad.addColorStop(0.5, bgObj.stops[1]);
    bgGrad.addColorStop(1, bgObj.stops[2]);
    c.fillStyle = bgGrad;
    c.fillRect(0, 0, totalW, totalH);

    // Subtle radial highlight
    const glow = c.createRadialGradient(totalW * 0.25, totalH * 0.15, 20, totalW * 0.25, totalH * 0.15, totalW * 0.7);
    glow.addColorStop(0, "rgba(255,255,255,0.18)");
    glow.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = glow;
    c.fillRect(0, 0, totalW, totalH);

    const cardX = Math.round((totalW - cardW) / 2);
    const cardY = Math.round((totalH - cardH) / 2);

    // 2. Shadow & Glass Ring
    if (state.shadow > 0) {
      c.save();
      c.shadowColor = `rgba(0, 0, 0, ${(state.shadow / 100) * 0.65})`;
      c.shadowBlur = (state.shadow / 100) * 65;
      c.shadowOffsetY = (state.shadow / 100) * 26;
      c.fillStyle = "#0f172a";
      roundRect(c, cardX, cardY, cardW, cardH, state.radius);
      c.fill();
      c.restore();
    }

    if (state.frame === "glass") {
      c.save();
      c.fillStyle = "rgba(255, 255, 255, 0.18)";
      roundRect(c, cardX - 10, cardY - 10, cardW + 20, cardH + 20, state.radius + 8);
      c.fill();
      c.restore();
    }

    // 3. Clip Main Window Card
    c.save();
    roundRect(c, cardX, cardY, cardW, cardH, state.radius);
    c.clip();

    // Window Titlebar
    if (frameHeaderH > 0) {
      const isLight = state.frame === "macos-light";
      c.fillStyle = isLight ? "#f1f5f9" : "#161b26";
      c.fillRect(cardX, cardY, cardW, frameHeaderH);

      if (state.frame.startsWith("macos")) {
        const dots = ["#ff5f56", "#ffbd2e", "#27c93f"];
        dots.forEach((col, i) => {
          c.beginPath();
          c.fillStyle = col;
          c.arc(cardX + 20 + i * 20, cardY + 21, 6, 0, Math.PI * 2);
          c.fill();
        });
      } else if (state.frame === "win11") {
        c.strokeStyle = "#94a3b8";
        c.lineWidth = 1.5;
        c.strokeRect(cardX + cardW - 64, cardY + 15, 10, 10);
        c.beginPath();
        c.moveTo(cardX + cardW - 96, cardY + 20);
        c.lineTo(cardX + cardW - 84, cardY + 20);
        c.moveTo(cardX + cardW - 34, cardY + 15);
        c.lineTo(cardX + cardW - 24, cardY + 25);
        c.moveTo(cardX + cardW - 24, cardY + 15);
        c.lineTo(cardX + cardW - 34, cardY + 25);
        c.stroke();
      }

      const titleStr = state.mode === "code"
        ? (document.getElementById("windowTitleInput").value || "snippet.ts")
        : "AuraShot Studio";
      c.fillStyle = isLight ? "#475569" : "#94a3b8";
      c.font = "600 13px Segoe UI, sans-serif";
      c.textAlign = "center";
      c.fillText(titleStr, cardX + cardW / 2, cardY + 26);
      c.textAlign = "left";
    }

    const contentY = cardY + frameHeaderH;

    // 4. Draw Mode Body
    if (state.mode === "image") {
      const src = state.uploadedImage || sampleCanvas;
      c.drawImage(src, cardX, contentY, innerW, innerH);
    } else if (state.mode === "code") {
      c.fillStyle = "#0d1117";
      c.fillRect(cardX, contentY, innerW, innerH);

      const lines = (document.getElementById("codeTextarea").value || "").split("\n");
      c.font = "16px Consolas, 'Cascadia Code', monospace";
      lines.forEach((line, idx) => {
        const ly = contentY + 42 + idx * 30;
        c.fillStyle = "#475569";
        c.fillText(String(idx + 1).padStart(2, " "), cardX + 24, ly);
        drawHighlightedCodeLine(c, line, cardX + 66, ly);
      });
    } else if (state.mode === "card") {
      const cardBg = c.createLinearGradient(cardX, contentY, cardX + innerW, contentY + innerH);
      cardBg.addColorStop(0, "#0f172a");
      cardBg.addColorStop(1, "#1e1b4b");
      c.fillStyle = cardBg;
      c.fillRect(cardX, contentY, innerW, innerH);

      const tag = document.getElementById("cardTagInput").value || "UPDATE";
      const headline = document.getElementById("cardHeadlineInput").value || "";
      const body = document.getElementById("cardBodyInput").value || "";

      c.fillStyle = "rgba(56, 189, 248, 0.16)";
      roundRect(c, cardX + 48, contentY + 48, Math.max(130, tag.length * 10 + 28), 32, 16);
      c.fill();

      c.fillStyle = "#38bdf8";
      c.font = "bold 13px Segoe UI, sans-serif";
      c.fillText(tag, cardX + 64, contentY + 69);

      c.fillStyle = "#ffffff";
      c.font = "bold 31px Segoe UI, sans-serif";
      wrapText(c, headline, cardX + 48, contentY + 132, innerW - 96, 40);

      c.fillStyle = "#94a3b8";
      c.font = "18px Segoe UI, sans-serif";
      wrapText(c, body, cardX + 48, contentY + 245, innerW - 96, 28);
    }

    c.restore(); // End card clip

    // 5. Render Annotations (Arrows, Boxes, Privacy Blur)
    const allAnnots = state.drawing ? [...state.annotations, state.drawing] : state.annotations;
    allAnnots.forEach(a => {
      const x1 = a.nx1 * totalW;
      const y1 = a.ny1 * totalH;
      const x2 = a.nx2 * totalW;
      const y2 = a.ny2 * totalH;

      if (a.type === "arrow") {
        drawArrow(c, x1, y1, x2, y2);
      } else if (a.type === "box") {
        c.save();
        c.strokeStyle = "#f43f5e";
        c.lineWidth = 4;
        c.shadowColor = "rgba(244,63,94,0.45)";
        c.shadowBlur = 12;
        roundRect(c, Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1), 8);
        c.stroke();
        c.restore();
      } else if (a.type === "blur") {
        pixelateRegion(c, targetCanvas, x1, y1, x2, y2, scaleFactor);
      }
    });

    // 6. Anti-Theft Full Diagonal Security Grid when Locked (Zero Free Usage!)
    if (showFreeWatermark) {
      c.save();
      c.fillStyle = "rgba(8, 10, 18, 0.24)";
      c.fillRect(0, 0, totalW, totalH);

      c.translate(totalW / 2, totalH / 2);
      c.rotate(-Math.PI / 7);
      c.font = "900 26px Segoe UI, sans-serif";
      c.fillStyle = "rgba(255, 255, 255, 0.34)";
      c.textAlign = "center";
      for (let gy = -totalH; gy <= totalH; gy += 130) {
        for (let gx = -totalW; gx <= totalW; gx += 620) {
          c.fillText("🔒 LOCKED PREVIEW • BUY KEY AT TANTRUM46.GUMROAD.COM", gx, gy);
        }
      }
      c.restore();

      const badgeText = "🔒 BẢN XEM TRƯỚC ĐANG KHÓA • MUA LICENSE KEY ĐỂ MỞ KHÓA & XUẤT 4K";
      c.save();
      c.font = "bold 15px Segoe UI, sans-serif";
      const tw = c.measureText(badgeText).width;
      const bx = Math.round((totalW - (tw + 28)) / 2);
      const by = totalH - 48;

      c.fillStyle = "rgba(220, 38, 38, 0.92)";
      roundRect(c, bx, by, tw + 28, 34, 9);
      c.fill();
      c.fillStyle = "#ffffff";
      c.fillText(badgeText, bx + 14, by + 22);
      c.restore();
    } else if (state.customBrand.trim()) {
      // Pro Custom Brand Signature
      c.save();
      const brandStr = state.customBrand.trim();
      c.font = "600 14px Segoe UI, sans-serif";
      const tw = c.measureText(brandStr).width;
      const bx = totalW - tw - 38;
      const by = totalH - 40;

      c.fillStyle = "rgba(0, 0, 0, 0.42)";
      roundRect(c, bx, by, tw + 22, 28, 14);
      c.fill();
      c.fillStyle = "rgba(255,255,255,0.92)";
      c.fillText(brandStr, bx + 11, by + 19);
      c.restore();
    }

    c.restore();
  }

  function drawHighlightedCodeLine(c, line, x, y) {
    const tokens = line.split(/(\s+|[{}()[\].,:;"]|export|async|function|const|await|if|throw|new|return)/g).filter(Boolean);
    let curX = x;
    const keywords = new Set(["export", "async", "function", "const", "await", "if", "throw", "new", "return"]);
    let inString = false;

    tokens.forEach(tok => {
      if (tok === '"') inString = !inString;
      if (inString || tok === '"') {
        c.fillStyle = "#a5d6ff";
      } else if (keywords.has(tok)) {
        c.fillStyle = "#ff7b72";
      } else if (/^[A-Z]/.test(tok)) {
        c.fillStyle = "#d2a8ff";
      } else {
        c.fillStyle = "#e6edf3";
      }
      c.fillText(tok, curX, y);
      curX += c.measureText(tok).width;
    });
  }

  function wrapText(c, text, x, y, maxWidth, lineHeight) {
    const words = text.split(" ");
    let line = "";
    let curY = y;
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + " ";
      if (c.measureText(testLine).width > maxWidth && n > 0) {
        c.fillText(line, x, curY);
        line = words[n] + " ";
        curY += lineHeight;
      } else {
        line = testLine;
      }
    }
    c.fillText(line, x, curY);
  }

  function drawArrow(c, x1, y1, x2, y2) {
    const headLen = 18;
    const angle = Math.atan2(y2 - y1, x2 - x1);
    c.save();
    c.strokeStyle = "#fbbf24";
    c.fillStyle = "#fbbf24";
    c.lineWidth = 4.5;
    c.lineCap = "round";
    c.shadowColor = "rgba(0,0,0,0.45)";
    c.shadowBlur = 8;

    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.stroke();

    c.beginPath();
    c.moveTo(x2, y2);
    c.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
    c.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
    c.closePath();
    c.fill();
    c.restore();
  }

  function pixelateRegion(c, targetCanvas, x1, y1, x2, y2, scaleFactor) {
    const rx = Math.round(Math.min(x1, x2) * scaleFactor);
    const ry = Math.round(Math.min(y1, y2) * scaleFactor);
    const rw = Math.round(Math.abs(x2 - x1) * scaleFactor);
    const rh = Math.round(Math.abs(y2 - y1) * scaleFactor);
    if (rw < 6 || rh < 6) return;

    const blockSize = Math.max(10, Math.round(14 * scaleFactor));
    const imgData = c.getImageData(rx, ry, rw, rh);
    const d = imgData.data;

    for (let py = 0; py < rh; py += blockSize) {
      for (let px = 0; px < rw; px += blockSize) {
        const sampleIdx = (py * rw + px) * 4;
        const r = d[sampleIdx];
        const g = d[sampleIdx + 1];
        const b = d[sampleIdx + 2];

        for (let by = 0; by < blockSize && py + by < rh; by++) {
          for (let bx = 0; bx < blockSize && px + bx < rw; bx++) {
            const idx = ((py + by) * rw + (px + bx)) * 4;
            d[idx] = r;
            d[idx + 1] = g;
            d[idx + 2] = b;
          }
        }
      }
    }
    c.putImageData(imgData, rx, ry);
  }

  function refreshCanvas() {
    renderScene(canvas, 1);
  }

  // Build Background Swatches
  function renderSwatches() {
    const container = document.getElementById("bgSwatches");
    container.innerHTML = "";
    const isPro = guard.isProActive();

    BACKGROUNDS.forEach(bg => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "swatch" + (state.bgId === bg.id ? " active" : "");
      btn.title = bg.name + (bg.pro && !isPro ? " (PRO Key Required)" : "");
      btn.style.background = `linear-gradient(135deg, ${bg.stops[0]}, ${bg.stops[1]}, ${bg.stops[2]})`;

      if (bg.pro && !isPro) {
        const lock = document.createElement("span");
        lock.className = "lock-icon";
        lock.textContent = "🔒";
        btn.appendChild(lock);
      }

      btn.addEventListener("click", () => {
        if (bg.pro && !guard.isProActive()) {
          showToast(state.lang === "vi"
            ? "Màu nền Studio này thuộc gói PRO. Nhập License Key để mở khóa!"
            : "This Studio gradient requires a PRO License Key!");
          openLicenseModal();
          return;
        }
        state.bgId = bg.id;
        renderSwatches();
        refreshCanvas();
      });

      container.appendChild(btn);
    });
  }

  // Update UI for Free vs Pro State
  function syncLicenseUI() {
    const isPro = guard.isProActive();
    const saved = guard.getSavedLicense();
    const pill = document.getElementById("openLicenseBtn");
    const badgeText = document.getElementById("licenseBadgeText");
    const qualityInd = document.getElementById("qualityIndicator");
    const dict = I18N[state.lang];

    if (isPro && saved) {
      pill.classList.add("is-pro");
      badgeText.textContent = `${dict.pro_pill} (${saved.uses}/${saved.maxDevices})`;
      qualityInd.textContent = state.lang === "vi" ? "4K Ultra HD • Đã xóa Watermark" : "4K Ultra HD • Watermark Removed";
      qualityInd.classList.add("is-pro");
      document.getElementById("blurProTag").classList.add("hidden");
      document.getElementById("licenseActiveBox").classList.remove("hidden");
      document.getElementById("activeMaskedKey").textContent = saved.maskedKey;
      document.getElementById("activeDeviceCount").textContent = `${saved.uses}/${saved.maxDevices}`;
    } else {
      pill.classList.remove("is-pro");
      badgeText.textContent = dict.free_pill;
      qualityInd.textContent = state.lang === "vi" ? "🔒 Đang khóa xuất ảnh • Cần License Key" : "🔒 Export Locked • License Key Required";
      qualityInd.classList.remove("is-pro");
      document.getElementById("blurProTag").classList.remove("hidden");
      document.getElementById("licenseActiveBox").classList.add("hidden");
      if (state.bgId && BACKGROUNDS.find(b => b.id === state.bgId)?.pro) {
        state.bgId = "aurora";
      }
    }

    // Apply checkout URLs from config.js
    const cfg = guard.getConfig();
    document.getElementById("buyWebKeyLink").href = cfg.webLicense.checkoutUrl;
    document.getElementById("buyAppKeyLink").href = cfg.appLicense.checkoutUrl;
    document.getElementById("buyBundleKeyLink").href = cfg.bundleLicense.checkoutUrl;
    document.getElementById("modalBuyWebLink").href = cfg.webLicense.checkoutUrl;
    document.getElementById("webPriceText").textContent = cfg.webLicense.priceLabel;
    document.getElementById("appPriceText").textContent = cfg.appLicense.priceLabel;
    document.getElementById("bundlePriceText").textContent = cfg.bundleLicense.priceLabel;
    document.getElementById("deviceIdFooter").textContent = "Device ID: " + guard.getOrCreateDeviceId();

    renderSwatches();
    refreshCanvas();
  }

  // Language Switcher
  function applyLanguage() {
    const dict = I18N[state.lang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    syncLicenseUI();
  }

  document.getElementById("langToggle").addEventListener("click", () => {
    state.lang = state.lang === "vi" ? "en" : "vi";
    applyLanguage();
  });

  // Mode Tabs
  document.querySelectorAll(".seg-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".seg-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.mode = btn.dataset.mode;

      document.getElementById("imageInputs").classList.toggle("hidden", state.mode !== "image");
      document.getElementById("codeInputs").classList.toggle("hidden", state.mode !== "code");
      document.getElementById("cardInputs").classList.toggle("hidden", state.mode !== "card");
      refreshCanvas();
    });
  });

  // Upload & Paste Image
  function loadFileImage(file) {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        state.uploadedImage = img;
        state.mode = "image";
        document.querySelectorAll(".seg-btn").forEach(b => b.classList.toggle("active", b.dataset.mode === "image"));
        document.getElementById("imageInputs").classList.remove("hidden");
        document.getElementById("codeInputs").classList.add("hidden");
        document.getElementById("cardInputs").classList.add("hidden");
        refreshCanvas();
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  document.getElementById("imageUpload").addEventListener("change", e => loadFileImage(e.target.files[0]));
  document.getElementById("resetSampleBtn").addEventListener("click", () => {
    state.uploadedImage = null;
    refreshCanvas();
  });

  window.addEventListener("paste", e => {
    const items = e.clipboardData?.items || [];
    for (const item of items) {
      if (item.type.startsWith("image/")) {
        loadFileImage(item.getAsFile());
        showToast(state.lang === "vi" ? "Đã dán ảnh từ Clipboard!" : "Image pasted from Clipboard!");
        break;
      }
    }
  });

  const dropZone = document.getElementById("dropZone");
  dropZone.addEventListener("dragover", e => e.preventDefault());
  dropZone.addEventListener("drop", e => {
    e.preventDefault();
    if (e.dataTransfer.files.length) loadFileImage(e.dataTransfer.files[0]);
  });

  // Inputs & Sliders
  ["windowTitleInput", "codeTextarea", "cardTagInput", "cardHeadlineInput", "cardBodyInput"].forEach(id => {
    document.getElementById(id).addEventListener("input", refreshCanvas);
  });

  document.getElementById("frameSelect").addEventListener("change", e => {
    state.frame = e.target.value;
    refreshCanvas();
  });

  document.getElementById("ratioSelect").addEventListener("change", e => {
    const val = e.target.value;
    if ((val === "4:3" || val === "1:1") && !guard.isProActive()) {
      e.target.value = state.ratio;
      showToast(state.lang === "vi" ? "Tỉ lệ khung hình này cần mở khóa PRO Key!" : "This aspect ratio requires a PRO License Key!");
      openLicenseModal();
      return;
    }
    state.ratio = val;
    refreshCanvas();
  });

  document.getElementById("paddingRange").addEventListener("input", e => {
    state.padding = Number(e.target.value);
    document.getElementById("paddingVal").textContent = state.padding + "px";
    refreshCanvas();
  });

  document.getElementById("radiusRange").addEventListener("input", e => {
    state.radius = Number(e.target.value);
    document.getElementById("radiusVal").textContent = state.radius + "px";
    refreshCanvas();
  });

  document.getElementById("shadowRange").addEventListener("input", e => {
    state.shadow = Number(e.target.value);
    document.getElementById("shadowVal").textContent = state.shadow + "%";
    refreshCanvas();
  });

  document.getElementById("customWatermarkInput").addEventListener("input", e => {
    if (!guard.isProActive()) {
      e.target.value = "";
      openLicenseModal();
      return;
    }
    state.customBrand = e.target.value;
    refreshCanvas();
  });

  // Annotation Tools
  document.querySelectorAll(".tool-btn[data-tool]").forEach(btn => {
    btn.addEventListener("click", () => {
      const tool = btn.dataset.tool;
      if (tool === "blur" && !guard.isProActive()) {
        showToast(state.lang === "vi"
          ? "Công cụ Che mờ bảo mật thuộc gói PRO Key!"
          : "Privacy Redact / Blur requires a PRO License Key!");
        openLicenseModal();
        return;
      }
      document.querySelectorAll(".tool-btn[data-tool]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.tool = tool;
    });
  });

  document.getElementById("undoAnnotBtn").addEventListener("click", () => {
    state.annotations.pop();
    refreshCanvas();
  });

  document.getElementById("clearAnnotBtn").addEventListener("click", () => {
    state.annotations = [];
    refreshCanvas();
  });

  function getNormalizedCoords(evt) {
    const rect = canvas.getBoundingClientRect();
    return {
      nx: Math.max(0, Math.min(1, (evt.clientX - rect.left) / rect.width)),
      ny: Math.max(0, Math.min(1, (evt.clientY - rect.top) / rect.height))
    };
  }

  canvas.addEventListener("mousedown", e => {
    if (state.tool === "none") return;
    const { nx, ny } = getNormalizedCoords(e);
    state.drawing = { type: state.tool, nx1: nx, ny1: ny, nx2: nx, ny2: ny };
  });

  window.addEventListener("mousemove", e => {
    if (!state.drawing) return;
    const { nx, ny } = getNormalizedCoords(e);
    state.drawing.nx2 = nx;
    state.drawing.ny2 = ny;
    refreshCanvas();
  });

  window.addEventListener("mouseup", () => {
    if (!state.drawing) return;
    const dx = Math.abs(state.drawing.nx2 - state.drawing.nx1);
    const dy = Math.abs(state.drawing.ny2 - state.drawing.ny1);
    if (dx > 0.01 || dy > 0.01) {
      state.annotations.push(state.drawing);
    }
    state.drawing = null;
    refreshCanvas();
  });

  // Block Right-Click Save & Drag on Canvas when Locked
  canvas.addEventListener("contextmenu", e => {
    if (!guard.isProActive()) {
      e.preventDefault();
      showToast(state.lang === "vi" ? "🔒 Vui lòng nhập License Key để xuất và lưu ảnh!" : "🔒 Enter your License Key to export images!");
      openLicenseModal();
    }
  });
  canvas.addEventListener("dragstart", e => e.preventDefault());

  // Export Handlers (100% Paid License Key Required)
  function downloadCanvas(scaleFactor, forceWatermark, suffix) {
    const out = document.createElement("canvas");
    renderScene(out, scaleFactor, forceWatermark);
    const link = document.createElement("a");
    link.download = `aurashot-${suffix}-${Date.now()}.png`;
    link.href = out.toDataURL("image/png");
    link.click();
  }

  document.getElementById("exportProBtn").addEventListener("click", () => {
    if (!guard.isProActive()) {
      showToast(state.lang === "vi" ? "🔒 Bạn cần mua và nhập License Key để tải ảnh!" : "🔒 Please purchase and enter a License Key to export!");
      openLicenseModal();
      return;
    }
    downloadCanvas(2.4, false, "4k-pro");
    showToast(state.lang === "vi" ? "✦ Đã xuất ảnh 4K Ultra HD!" : "✦ Exported 4K Ultra HD PNG!");
  });

  document.getElementById("copyClipboardBtn").addEventListener("click", async () => {
    if (!guard.isProActive()) {
      showToast(state.lang === "vi" ? "🔒 Cần nhập License Key để copy ảnh!" : "🔒 License Key required to copy image!");
      openLicenseModal();
      return;
    }
    try {
      const out = document.createElement("canvas");
      renderScene(out, 2, false);
      out.toBlob(async blob => {
        await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
        showToast(state.lang === "vi" ? "Đã copy ảnh 4K vào Clipboard!" : "Copied 4K image to Clipboard!");
      });
    } catch {
      showToast(state.lang === "vi" ? "Trình duyệt chặn Clipboard, hãy bấm nút Xuất ảnh 4K." : "Clipboard blocked, please use Export 4K.");
    }
  });

  // License Modal Logic
  const modal = document.getElementById("licenseModal");
  const msgBox = document.getElementById("licenseMsg");

  function openLicenseModal() {
    msgBox.classList.add("hidden");
    modal.classList.remove("hidden");
  }

  function closeLicenseModal() {
    modal.classList.add("hidden");
  }

  document.getElementById("openLicenseBtn").addEventListener("click", openLicenseModal);
  document.getElementById("openLicenseBottomBtn").addEventListener("click", openLicenseModal);
  document.getElementById("closeModalBtn").addEventListener("click", closeLicenseModal);
  modal.addEventListener("click", e => {
    if (e.target === modal) closeLicenseModal();
  });

  document.getElementById("activateKeySubmitBtn").addEventListener("click", async () => {
    const btn = document.getElementById("activateKeySubmitBtn");
    const keyVal = document.getElementById("licenseKeyInput").value;
    btn.disabled = true;
    btn.textContent = state.lang === "vi" ? "Đang kiểm tra với Gumroad..." : "Verifying with Gumroad...";
    msgBox.classList.add("hidden");

    const res = await guard.activateKey(keyVal);
    btn.disabled = false;
    btn.textContent = I18N[state.lang].btn_verify_key;

    msgBox.classList.remove("hidden", "error", "success");
    msgBox.classList.add(res.success ? "success" : "error");
    msgBox.textContent = state.lang === "vi" ? res.messageVi : res.messageEn;

    if (res.success) {
      document.getElementById("licenseKeyInput").value = "";
      syncLicenseUI();
      showToast(state.lang === "vi" ? "🎉 Đã mở khóa AuraShot PRO!" : "🎉 AuraShot PRO Unlocked!");
    }
  });

  document.getElementById("deactivateKeyBtn").addEventListener("click", () => {
    guard.clearLicense();
    syncLicenseUI();
    showToast(state.lang === "vi" ? "Đã gỡ mã kích hoạt khỏi thiết bị này." : "License removed from this browser.");
  });

  // Toast helper
  let toastTimer = null;
  function showToast(text) {
    const t = document.getElementById("toast");
    t.textContent = text;
    t.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add("hidden"), 3200);
  }

  // PWA Install Prompt
  let deferredPrompt = null;
  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    deferredPrompt = e;
    const installBtn = document.getElementById("installPwaBtn");
    installBtn.classList.remove("hidden");
    installBtn.addEventListener("click", async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      deferredPrompt = null;
      installBtn.classList.add("hidden");
    });
  });

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  // Initial Boot + Silent Background License Revalidation
  applyLanguage();
  guard.revalidateSilently().then(check => {
    if (check.revokedReason) {
      syncLicenseUI();
      showToast(state.lang === "vi"
        ? "Mã Key đã bị thu hồi do hoàn tiền hoặc vượt giới hạn thiết bị."
        : "License revoked due to refund or device limit exceeded.");
    }
  });
})();
