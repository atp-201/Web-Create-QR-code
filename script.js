/* ======================================================
   LẤY PHẦN TỬ DOM
====================================================== */
const generateBtn = document.getElementById('generateBtn');
const borderSizeSelect = document.getElementById('borderSize');
const borderColorInput = document.getElementById('borderColor');
const radiusSelect = document.getElementById('radiusSelect');
const logoInput = document.getElementById('logoInput');
const logoPreview = document.getElementById('logoPreview');
const changeLogoBtn = document.getElementById('changeLogoBtn');
const removeLogoBtn = document.getElementById('removeLogoBtn');
const previewCanvas = document.getElementById('previewCanvas');
const previewCtx = previewCanvas.getContext('2d');

const downloadBtn = document.getElementById('downloadBtn');
const downloadJpgBtn = document.getElementById('downloadJpgBtn');
const downloadSvgBtn = document.getElementById('downloadSvgBtn');
const copyBtn = document.getElementById('copyBtn');
const shareBtn = document.getElementById('shareBtn');
const themeToggle = document.getElementById('themeToggle');

const vietqrBankSelect = document.getElementById('vietqrBank');
const getLocationBtn = document.getElementById('getLocationBtn');
const cornerSquareStyleSelect = document.getElementById('cornerSquareStyle');
const cornerDotStyleSelect = document.getElementById('cornerDotStyle');
const cornerSquareColorInput = document.getElementById('cornerSquareColor');
const cornerDotColorInput = document.getElementById('cornerDotColor');
const useCustomEyeColorCheckbox = document.getElementById('useCustomEyeColor');
const presetListEl = document.getElementById('presetList');

/* ======================================================
   DANH SÁCH NGÂN HÀNG VIETQR (BIN CHUẨN NAPAS)
====================================================== */
const VIETQR_BANKS = [
  { bin: "970436", name: "Vietcombank (VCB)" },
  { bin: "970407", name: "Techcombank (TCB)" },
  { bin: "970422", name: "MB Bank (MB)" },
  { bin: "970418", name: "BIDV" },
  { bin: "970415", name: "VietinBank (ICB)" },
  { bin: "970405", name: "Agribank (VBA)" },
  { bin: "970416", name: "ACB" },
  { bin: "970432", name: "VPBank" },
  { bin: "970423", name: "TPBank" },
  { bin: "970403", name: "Sacombank (STB)" },
  { bin: "970437", name: "HDBank" },
  { bin: "970441", name: "VIB" },
  { bin: "970443", name: "SHB" },
  { bin: "970426", name: "MSB" },
  { bin: "970448", name: "OCB" },
  { bin: "970440", name: "SeABank" },
  { bin: "970431", name: "Eximbank (EIB)" },
  { bin: "970449", name: "LPBank" },
  { bin: "970428", name: "Nam A Bank" },
  { bin: "970409", name: "Bac A Bank" },
  { bin: "970412", name: "PVcomBank" },
  { bin: "970425", name: "ABBank" },
  { bin: "970454", name: "BVBank (VietCapital)" },
  { bin: "970419", name: "NCB" },
  { bin: "970452", name: "KienLongBank" },
  { bin: "546034", name: "Cake by VPBank" },
  { bin: "546035", name: "Ubank by VPBank" },
  { bin: "963388", name: "Timo by BVBank" },
  { bin: "970424", name: "Shinhan Bank" },
  { bin: "970457", name: "Woori Bank" },
  { bin: "458761", name: "HSBC" }
];

/* ======================================================
   BỘ MẪU PHỐI MÀU NHANH (PRESETS)
====================================================== */
const COLOR_PRESETS = [
  {
    id: "classic",
    labelKey: "presetClassic",
    swatch: "linear-gradient(135deg, #111827, #374151)",
    qrColor1: "#000000", qrColor2: "#4f46e5", useGradient: false, dotStyle: "square",
    bgColor: "#ffffff", borderColor: "#4f46e5", transparentBg: false, borderSize: "0", radius: "0",
    cornerSquareStyle: "square", cornerDotStyle: "square", useCustomEyeColor: false,
    cornerSquareColor: "#000000", cornerDotColor: "#000000"
  },
  {
    id: "ocean",
    labelKey: "presetOcean",
    swatch: "linear-gradient(135deg, #4f46e5, #06b6d4)",
    qrColor1: "#4f46e5", qrColor2: "#06b6d4", useGradient: true, dotStyle: "rounded",
    bgColor: "#ffffff", borderColor: "#4f46e5", transparentBg: false, borderSize: "4", radius: "12",
    cornerSquareStyle: "extra-rounded", cornerDotStyle: "dot", useCustomEyeColor: true,
    cornerSquareColor: "#312e81", cornerDotColor: "#0891b2"
  },
  {
    id: "sunset",
    labelKey: "presetSunset",
    swatch: "linear-gradient(135deg, #f97316, #db2777)",
    qrColor1: "#ea580c", qrColor2: "#db2777", useGradient: true, dotStyle: "dots",
    bgColor: "#fff7ed", borderColor: "#f97316", transparentBg: false, borderSize: "4", radius: "12",
    cornerSquareStyle: "extra-rounded", cornerDotStyle: "dot", useCustomEyeColor: true,
    cornerSquareColor: "#be185d", cornerDotColor: "#ea580c"
  },
  {
    id: "emerald",
    labelKey: "presetEmerald",
    swatch: "linear-gradient(135deg, #059669, #0d9488)",
    qrColor1: "#059669", qrColor2: "#0d9488", useGradient: true, dotStyle: "classy",
    bgColor: "#f0fdf4", borderColor: "#10b981", transparentBg: false, borderSize: "4", radius: "12",
    cornerSquareStyle: "extra-rounded", cornerDotStyle: "dot", useCustomEyeColor: true,
    cornerSquareColor: "#065f46", cornerDotColor: "#0f766e"
  },
  {
    id: "royal",
    labelKey: "presetRoyal",
    swatch: "linear-gradient(135deg, #7c3aed, #2563eb)",
    qrColor1: "#7c3aed", qrColor2: "#2563eb", useGradient: true, dotStyle: "rounded",
    bgColor: "#ffffff", borderColor: "#7c3aed", transparentBg: false, borderSize: "8", radius: "20",
    cornerSquareStyle: "extra-rounded", cornerDotStyle: "dot", useCustomEyeColor: true,
    cornerSquareColor: "#4c1d95", cornerDotColor: "#d97706"
  },
  {
    id: "ruby",
    labelKey: "presetRuby",
    swatch: "linear-gradient(135deg, #991b1b, #e11d48)",
    qrColor1: "#991b1b", qrColor2: "#e11d48", useGradient: true, dotStyle: "classy",
    bgColor: "#fff1f2", borderColor: "#e11d48", transparentBg: false, borderSize: "4", radius: "12",
    cornerSquareStyle: "dot", cornerDotStyle: "dot", useCustomEyeColor: true,
    cornerSquareColor: "#881337", cornerDotColor: "#e11d48"
  },
  {
    id: "vietqr",
    labelKey: "presetVietqr",
    swatch: "linear-gradient(135deg, #00338d, #0077b6)",
    qrColor1: "#00338d", qrColor2: "#0077b6", useGradient: true, dotStyle: "rounded",
    bgColor: "#ffffff", borderColor: "#00338d", transparentBg: false, borderSize: "8", radius: "12",
    cornerSquareStyle: "extra-rounded", cornerDotStyle: "dot", useCustomEyeColor: true,
    cornerSquareColor: "#00338d", cornerDotColor: "#e11d48"
  }
];

/* ======================================================
   KHỞI TẠO & CHẠY NGAY KHI VÀO TRANG
====================================================== */
function populateBanks() {
  if (!vietqrBankSelect) return;
  vietqrBankSelect.innerHTML = '';
  VIETQR_BANKS.forEach(bank => {
    const opt = document.createElement('option');
    opt.value = bank.bin;
    opt.textContent = bank.name;
    vietqrBankSelect.appendChild(opt);
  });
}

function renderPresets() {
  if (!presetListEl) return;
  const dict = getCurrentDict();
  const activeId = presetListEl.dataset.activePreset || 'classic';
  presetListEl.innerHTML = '';
  COLOR_PRESETS.forEach(preset => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'preset-btn' + (preset.id === activeId ? ' active' : '');
    btn.dataset.presetId = preset.id;
    btn.innerHTML = `<span class="preset-swatch" style="background: ${preset.swatch};"></span><span class="preset-name">${dict[preset.labelKey] || preset.id}</span>`;
    btn.addEventListener('click', () => applyPreset(preset.id));
    presetListEl.appendChild(btn);
  });
}

function setActivePreset(presetId) {
  if (!presetListEl) return;
  presetListEl.dataset.activePreset = presetId || '';
  presetListEl.querySelectorAll('.preset-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.presetId === presetId);
  });
}

function applyPreset(presetId) {
  const preset = COLOR_PRESETS.find(p => p.id === presetId);
  if (!preset) return;

  document.getElementById('qrColor1').value = preset.qrColor1;
  document.getElementById('qrColor2').value = preset.qrColor2;
  document.getElementById('useGradient').checked = preset.useGradient;
  document.getElementById('dotStyle').value = preset.dotStyle;

  document.getElementById('bgColor').value = preset.bgColor;
  borderColorInput.value = preset.borderColor;
  document.getElementById('transparentBg').checked = preset.transparentBg;
  borderSizeSelect.value = preset.borderSize;
  radiusSelect.value = preset.radius;

  cornerSquareStyleSelect.value = preset.cornerSquareStyle;
  cornerDotStyleSelect.value = preset.cornerDotStyle;
  useCustomEyeColorCheckbox.checked = preset.useCustomEyeColor;
  cornerSquareColorInput.value = preset.cornerSquareColor;
  cornerDotColorInput.value = preset.cornerDotColor;

  setActivePreset(preset.id);
  generateQRBase();
  updatePreviewCanvas();
}

/* ======================================================
   DARK MODE THEME
====================================================== */
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
  document.body.classList.add('dark-mode');
  themeToggle.textContent = '☀️';
}
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  themeToggle.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

/* ======================================================
   ĐA NGÔN NGỮ
====================================================== */
const translations = {
  vi: {
    pageTitle: "Tạo QR Code Online",
    title: "✨ Trình tạo QR Code",
    subtitle: "Nhanh chóng & Sắc nét",
    tabText: "🔗 Link/Chữ",
    tabVietqr: "🏦 VietQR",
    tabWifi: "📶 WiFi",
    tabVcard: "📇 Liên hệ",
    tabPhone: "📞 Gọi điện",
    tabEmail: "📧 Email",
    tabSms: "💬 SMS",
    tabGeo: "📍 Vị trí",
    tabEvent: "📅 Sự kiện",
    input: "Nhập link hoặc nội dung (VD: google.com)",
    vietqrAccount: "Số tài khoản ngân hàng",
    vietqrAmount: "Số tiền VNĐ (tùy chọn)",
    vietqrMemo: "Nội dung chuyển khoản (tùy chọn)",
    wifiSsid: "Tên mạng WiFi (SSID)",
    wifiWpa: "Bảo mật WPA/WPA2",
    wifiWep: "Bảo mật WEP",
    wifiNoPass: "Không mật khẩu",
    wifiPass: "Mật khẩu WiFi",
    vcardName: "Họ và Tên",
    vcardPhone: "Số điện thoại",
    vcardEmail: "Email",
    phoneNumber: "Số điện thoại (VD: 0912345678)",
    emailTo: "Email người nhận",
    emailSub: "Tiêu đề email",
    emailBody: "Nội dung email",
    smsPhone: "Số điện thoại nhận",
    smsMsg: "Nội dung tin nhắn",
    geoLat: "Vĩ độ (VD: 21.0285)",
    geoLng: "Kinh độ (VD: 105.8542)",
    geoLabel: "Tên địa điểm (tùy chọn)",
    getLocation: "📍 Lấy vị trí hiện tại",
    locating: "⏳ Đang lấy vị trí...",
    geoNotSupported: "Trình duyệt không hỗ trợ định vị.",
    geoDenied: "Không thể lấy vị trí. Vui lòng cho phép quyền định vị.",
    eventTitle: "Tên sự kiện",
    eventStart: "Bắt đầu",
    eventEnd: "Kết thúc",
    eventLocation: "Địa điểm (tùy chọn)",
    eventDesc: "Mô tả sự kiện (tùy chọn)",
    generate: "⚡ Cập nhật QR",
    settingsTitle: "⚙️ Tùy chỉnh Nâng cao",
    presetsTitle: "✨ Mẫu phối màu nhanh",
    presetClassic: "Cổ điển",
    presetOcean: "Đại dương",
    presetSunset: "Hoàng hôn",
    presetEmerald: "Ngọc bích",
    presetRoyal: "Hoàng gia",
    presetRuby: "Đỏ Ruby",
    presetVietqr: "VietQR",
    qrColorTitle: "🎨 Màu sắc & Kiểu chấm",
    labelQrColor: "Màu QR",
    labelGradient: "Gradient",
    useGradient: "Bật Gradient",
    dotSquare: "Chấm Vuông (Cơ bản)",
    dotRound: "Chấm Tròn",
    dotRounded: "Bo góc mềm",
    dotClassy: "Sang trọng (Classy)",
    eyeStyleTitle: "👁️ Tùy chỉnh 3 mắt QR",
    labelEyeFrame: "Khung góc",
    labelEyeDot: "Chấm góc",
    useCustomEyeColor: "Màu riêng",
    eyeSquare: "Khung vuông",
    eyeRounded: "Khung bo tròn",
    eyeDot: "Khung tròn",
    eyeDotSquare: "Chấm vuông",
    eyeDotRound: "Chấm tròn",
    bgColorTitle: "🔲 Nền, Viền & Bo góc",
    labelBg: "Nền",
    labelBorder: "Viền",
    transparentBg: "Nền trong suốt",
    borderNone: "Không viền ngoài",
    borderThin: "Viền mỏng (4px)",
    borderMedium: "Viền vừa (8px)",
    borderThick: "Viền dày (12px)",
    cornerSquare: "Góc Vuông",
    cornerSoft: "Bo góc nhẹ",
    cornerStrong: "Bo góc nhiều",
    logoCenter: "🖼️ Thêm Logo ở giữa",
    changeLogo: "📁 Chọn ảnh",
    removeLogo: "🗑️ Xóa",
    downloadPng: "⬇️ Tải PNG",
    downloadJpg: "🖼️ Tải JPG",
    downloadSvg: "📐 Tải SVG",
    copyQr: "📋 Sao chép",
    copySuccess: "✅ Đã sao chép!",
    copyError: "Trình duyệt không hỗ trợ sao chép ảnh trực tiếp.",
    shareQr: "📤 Chia sẻ",
    emptyAlert: "Vui lòng nhập nội dung!",
    shareTitle: "Mã QR của tôi"
  },
  en: {
    pageTitle: "Online QR Code Generator",
    title: "✨ QR Code Generator",
    subtitle: "Fast & Crisp",
    tabText: "🔗 Link/Text",
    tabVietqr: "🏦 VietQR",
    tabWifi: "📶 WiFi",
    tabVcard: "📇 Contact",
    tabPhone: "📞 Phone",
    tabEmail: "📧 Email",
    tabSms: "💬 SMS",
    tabGeo: "📍 Location",
    tabEvent: "📅 Event",
    input: "Enter link or text (e.g. google.com)",
    vietqrAccount: "Bank Account Number",
    vietqrAmount: "Amount in VND (optional)",
    vietqrMemo: "Transfer Description (optional)",
    wifiSsid: "WiFi Network Name (SSID)",
    wifiWpa: "WPA/WPA2 Security",
    wifiWep: "WEP Security",
    wifiNoPass: "No Password",
    wifiPass: "WiFi Password",
    vcardName: "Full Name",
    vcardPhone: "Phone Number",
    vcardEmail: "Email",
    phoneNumber: "Phone Number (e.g. +84912345678)",
    emailTo: "Recipient Email",
    emailSub: "Email Subject",
    emailBody: "Email Body",
    smsPhone: "Recipient Phone Number",
    smsMsg: "Message Text",
    geoLat: "Latitude (e.g. 21.0285)",
    geoLng: "Longitude (e.g. 105.8542)",
    geoLabel: "Place Name (optional)",
    getLocation: "📍 Use Current Location",
    locating: "⏳ Getting location...",
    geoNotSupported: "Geolocation is not supported by this browser.",
    geoDenied: "Unable to retrieve location. Please allow location access.",
    eventTitle: "Event Title",
    eventStart: "Start",
    eventEnd: "End",
    eventLocation: "Location (optional)",
    eventDesc: "Description (optional)",
    generate: "⚡ Update QR",
    settingsTitle: "⚙️ Advanced Settings",
    presetsTitle: "✨ Quick Color Presets",
    presetClassic: "Classic",
    presetOcean: "Ocean",
    presetSunset: "Sunset",
    presetEmerald: "Emerald",
    presetRoyal: "Royal",
    presetRuby: "Ruby",
    presetVietqr: "VietQR",
    qrColorTitle: "🎨 Colors & Dot Style",
    labelQrColor: "QR Color",
    labelGradient: "Gradient",
    useGradient: "Enable Gradient",
    dotSquare: "Square (Default)",
    dotRound: "Dots",
    dotRounded: "Rounded",
    dotClassy: "Classy",
    eyeStyleTitle: "👁️ Customize 3 QR Eyes",
    labelEyeFrame: "Eye Frame",
    labelEyeDot: "Eye Dot",
    useCustomEyeColor: "Custom Color",
    eyeSquare: "Square Frame",
    eyeRounded: "Rounded Frame",
    eyeDot: "Circle Frame",
    eyeDotSquare: "Square Dot",
    eyeDotRound: "Circle Dot",
    bgColorTitle: "🔲 Background, Border & Corners",
    labelBg: "Background",
    labelBorder: "Border",
    transparentBg: "Transparent",
    borderNone: "No border",
    borderThin: "Thin border (4px)",
    borderMedium: "Medium border (8px)",
    borderThick: "Thick border (12px)",
    cornerSquare: "Square",
    cornerSoft: "Soft rounded",
    cornerStrong: "Extra rounded",
    logoCenter: "🖼️ Center Logo",
    changeLogo: "📁 Upload",
    removeLogo: "🗑️ Remove",
    downloadPng: "⬇️ PNG",
    downloadJpg: "🖼️ JPG",
    downloadSvg: "📐 SVG",
    copyQr: "📋 Copy Image",
    copySuccess: "✅ Copied!",
    copyError: "Your browser does not support copying images directly.",
    shareQr: "📤 Share",
    emptyAlert: "Please enter content!",
    shareTitle: "My QR Code"
  },
  zh: {
    pageTitle: "在线二维码生成器",
    title: "✨ 二维码生成器",
    subtitle: "快速 & 高清",
    tabText: "🔗 链接/文本",
    tabVietqr: "🏦 VietQR",
    tabWifi: "📶 WiFi",
    tabVcard: "📇 联系人",
    tabPhone: "📞 电话",
    tabEmail: "📧 邮件",
    tabSms: "💬 短信",
    tabGeo: "📍 位置",
    tabEvent: "📅 日程",
    input: "输入链接或内容（例如：google.com）",
    vietqrAccount: "银行账号",
    vietqrAmount: "金额 VND（可选）",
    vietqrMemo: "转账备注（可选）",
    wifiSsid: "WiFi 名称 (SSID)",
    wifiWpa: "WPA/WPA2 加密",
    wifiWep: "WEP 加密",
    wifiNoPass: "无密码",
    wifiPass: "WiFi 密码",
    vcardName: "姓名",
    vcardPhone: "电话号码",
    vcardEmail: "电子邮箱",
    phoneNumber: "电话号码（例如：0912345678）",
    emailTo: "收件人邮箱",
    emailSub: "邮件主题",
    emailBody: "邮件内容",
    smsPhone: "接收手机号",
    smsMsg: "短信内容",
    geoLat: "纬度（例如：21.0285）",
    geoLng: "经度（例如：105.8542）",
    geoLabel: "地点名称（可选）",
    getLocation: "📍 获取当前位置",
    locating: "⏳ 正在定位...",
    geoNotSupported: "当前浏览器不支持定位。",
    geoDenied: "无法获取位置，请允许定位权限。",
    eventTitle: "活动名称",
    eventStart: "开始时间",
    eventEnd: "结束时间",
    eventLocation: "地点（可选）",
    eventDesc: "活动描述（可选）",
    generate: "⚡ 更新二维码",
    settingsTitle: "⚙️ 高级设置",
    presetsTitle: "✨ 快速配色方案",
    presetClassic: "经典",
    presetOcean: "海洋",
    presetSunset: "日落",
    presetEmerald: "翡翠",
    presetRoyal: "皇家",
    presetRuby: "红宝石",
    presetVietqr: "VietQR",
    qrColorTitle: "🎨 颜色与码点样式",
    labelQrColor: "主色",
    labelGradient: "渐变色",
    useGradient: "启用渐变",
    dotSquare: "方形（默认）",
    dotRound: "圆点",
    dotRounded: "圆角",
    dotClassy: "优雅风格",
    eyeStyleTitle: "👁️ 自定义三个定位角",
    labelEyeFrame: "角框",
    labelEyeDot: "角点",
    useCustomEyeColor: "自定义颜色",
    eyeSquare: "方形框",
    eyeRounded: "圆角框",
    eyeDot: "圆形框",
    eyeDotSquare: "方形点",
    eyeDotRound: "圆形点",
    bgColorTitle: "🔲 背景、边框与圆角",
    labelBg: "背景",
    labelBorder: "边框",
    transparentBg: "透明背景",
    borderNone: "无边框",
    borderThin: "细边框 (4px)",
    borderMedium: "中边框 (8px)",
    borderThick: "粗边框 (12px)",
    cornerSquare: "直角",
    cornerSoft: "小圆角",
    cornerStrong: "大圆角",
    logoCenter: "🖼️ 添加中心 Logo",
    changeLogo: "📁 选择图片",
    removeLogo: "🗑️ 移除",
    downloadPng: "⬇️ 下载 PNG",
    downloadJpg: "🖼️ 下载 JPG",
    downloadSvg: "📐 下载 SVG",
    copyQr: "📋 复制图片",
    copySuccess: "✅ 已复制!",
    copyError: "浏览器不支持直接复制图片。",
    shareQr: "📤 分享",
    emptyAlert: "请输入内容！",
    shareTitle: "我的二维码"
  },
  ja: {
    pageTitle: "オンラインQRコード作成",
    title: "✨ QRコード作成ツール",
    subtitle: "高速 & 高画質",
    tabText: "🔗 リンク/文字",
    tabVietqr: "🏦 VietQR",
    tabWifi: "📶 WiFi",
    tabVcard: "📇 連絡先",
    tabPhone: "📞 電話",
    tabEmail: "📧 メール",
    tabSms: "💬 SMS",
    tabGeo: "📍 位置情報",
    tabEvent: "📅 イベント",
    input: "URLまたはテキストを入力（例: google.com）",
    vietqrAccount: "銀行口座番号",
    vietqrAmount: "金額 VND（任意）",
    vietqrMemo: "振込メモ（任意）",
    wifiSsid: "WiFiネットワーク名 (SSID)",
    wifiWpa: "WPA/WPA2 暗号化",
    wifiWep: "WEP 暗号化",
    wifiNoPass: "パスワードなし",
    wifiPass: "WiFiパスワード",
    vcardName: "氏名",
    vcardPhone: "電話番号",
    vcardEmail: "メールアドレス",
    phoneNumber: "電話番号（例: 0912345678）",
    emailTo: "宛先メールアドレス",
    emailSub: "件名",
    emailBody: "本文",
    smsPhone: "送信先電話番号",
    smsMsg: "メッセージ内容",
    geoLat: "緯度（例: 21.0285）",
    geoLng: "経度（例: 105.8542）",
    geoLabel: "場所の名前（任意）",
    getLocation: "📍 現在地を取得",
    locating: "⏳ 取得中...",
    geoNotSupported: "このブラウザは位置情報に対応していません。",
    geoDenied: "位置情報を取得できませんでした。",
    eventTitle: "イベント名",
    eventStart: "開始日時",
    eventEnd: "終了日時",
    eventLocation: "場所（任意）",
    eventDesc: "説明（任意）",
    generate: "⚡ QRを更新",
    settingsTitle: "⚙️ 詳細設定",
    presetsTitle: "✨ クイック配色プリセット",
    presetClassic: "クラシック",
    presetOcean: "オーシャン",
    presetSunset: "サンセット",
    presetEmerald: "エメラルド",
    presetRoyal: "ロイヤル",
    presetRuby: "ルビー",
    presetVietqr: "VietQR",
    qrColorTitle: "🎨 色とドットスタイル",
    labelQrColor: "QRの色",
    labelGradient: "グラデーション",
    useGradient: "グラデーション有効",
    dotSquare: "四角（標準）",
    dotRound: "ドット",
    dotRounded: "丸角",
    dotClassy: "クラッシー",
    eyeStyleTitle: "👁️ 3つのコーナー設定",
    labelEyeFrame: "外枠",
    labelEyeDot: "内点",
    useCustomEyeColor: "個別カラー",
    eyeSquare: "四角枠",
    eyeRounded: "丸角枠",
    eyeDot: "円形枠",
    eyeDotSquare: "四角点",
    eyeDotRound: "丸点",
    bgColorTitle: "🔲 背景・枠線・角丸",
    labelBg: "背景",
    labelBorder: "枠線",
    transparentBg: "透過背景",
    borderNone: "枠線なし",
    borderThin: "細い枠線 (4px)",
    borderMedium: "中くらいの枠線 (8px)",
    borderThick: "太い枠線 (12px)",
    cornerSquare: "角あり",
    cornerSoft: "少し丸める",
    cornerStrong: "大きく丸める",
    logoCenter: "🖼️ 中央ロゴを追加",
    changeLogo: "📁 画像を選択",
    removeLogo: "🗑️ 削除",
    downloadPng: "⬇️ PNG保存",
    downloadJpg: "🖼️ JPG保存",
    downloadSvg: "📐 SVG保存",
    copyQr: "📋 画像コピー",
    copySuccess: "✅ コピー完了!",
    copyError: "画像のクリップボードコピーに対応していません。",
    shareQr: "📤 共有",
    emptyAlert: "内容を入力してください！",
    shareTitle: "マイQRコード"
  },
  ko: {
    pageTitle: "온라인 QR 코드 생성기",
    title: "✨ QR 코드 생성기",
    subtitle: "빠르고 선명하게",
    tabText: "🔗 링크/텍스트",
    tabVietqr: "🏦 VietQR",
    tabWifi: "📶 WiFi",
    tabVcard: "📇 연락처",
    tabPhone: "📞 전화",
    tabEmail: "📧 이메일",
    tabSms: "💬 SMS",
    tabGeo: "📍 위치",
    tabEvent: "📅 일정",
    input: "링크 또는 텍스트 입력 (예: google.com)",
    vietqrAccount: "은행 계좌번호",
    vietqrAmount: "금액 VND (선택)",
    vietqrMemo: "송금 메모 (선택)",
    wifiSsid: "WiFi 이름 (SSID)",
    wifiWpa: "WPA/WPA2 보안",
    wifiWep: "WEP 보안",
    wifiNoPass: "비밀번호 없음",
    wifiPass: "WiFi 비밀번호",
    vcardName: "이름",
    vcardPhone: "전화번호",
    vcardEmail: "이메일",
    phoneNumber: "전화번호 (예: 0912345678)",
    emailTo: "받는 사람 이메일",
    emailSub: "이메일 제목",
    emailBody: "이메일 내용",
    smsPhone: "받는 전화번호",
    smsMsg: "메시지 내용",
    geoLat: "위도 (예: 21.0285)",
    geoLng: "경도 (예: 105.8542)",
    geoLabel: "장소 이름 (선택)",
    getLocation: "📍 현재 위치 가져오기",
    locating: "⏳ 위치 확인 중...",
    geoNotSupported: "이 브라우저는 위치 정보를 지원하지 않습니다.",
    geoDenied: "위치를 가져올 수 없습니다. 위치 권한을 허용해 주세요.",
    eventTitle: "일정 제목",
    eventStart: "시작",
    eventEnd: "종료",
    eventLocation: "장소 (선택)",
    eventDesc: "설명 (선택)",
    generate: "⚡ QR 업데이트",
    settingsTitle: "⚙️ 고급 설정",
    presetsTitle: "✨ 빠른 색상 프리셋",
    presetClassic: "클래식",
    presetOcean: "오션",
    presetSunset: "선셋",
    presetEmerald: "에메랄드",
    presetRoyal: "로열",
    presetRuby: "루비",
    presetVietqr: "VietQR",
    qrColorTitle: "🎨 색상 및 도트 스타일",
    labelQrColor: "QR 색상",
    labelGradient: "그라데이션",
    useGradient: "그라데이션 사용",
    dotSquare: "사각형 (기본)",
    dotRound: "원형 도트",
    dotRounded: "둥근 사각형",
    dotClassy: "클래식",
    eyeStyleTitle: "👁️ 3개 모서리 눈 설정",
    labelEyeFrame: "바깥 틀",
    labelEyeDot: "안쪽 점",
    useCustomEyeColor: "개별 색상",
    eyeSquare: "사각 틀",
    eyeRounded: "둥근 틀",
    eyeDot: "원형 틀",
    eyeDotSquare: "사각 점",
    eyeDotRound: "원형 점",
    bgColorTitle: "🔲 배경, 테두리 및 모서리",
    labelBg: "배경",
    labelBorder: "테두리",
    transparentBg: "투명 배경",
    borderNone: "테두리 없음",
    borderThin: "얇은 테두리 (4px)",
    borderMedium: "보통 테두리 (8px)",
    borderThick: "두꺼운 테두리 (12px)",
    cornerSquare: "직각",
    cornerSoft: "약간 둥글게",
    cornerStrong: "많이 둥글게",
    logoCenter: "🖼️ 중앙 로고 추가",
    changeLogo: "📁 이미지 선택",
    removeLogo: "🗑️ 삭제",
    downloadPng: "⬇️ PNG 저장",
    downloadJpg: "🖼️ JPG 저장",
    downloadSvg: "📐 SVG 저장",
    copyQr: "📋 이미지 복사",
    copySuccess: "✅ 복사됨!",
    copyError: "브라우저가 이미지 직접 복사를 지원하지 않습니다.",
    shareQr: "📤 공유",
    emptyAlert: "내용을 입력해 주세요!",
    shareTitle: "내 QR 코드"
  }
};
const langSelect = document.getElementById('languageSelect');
function getCurrentDict() {
  return translations[langSelect.value] || translations['en'];
}
function applyLanguage(lang) {
  const dict = translations[lang] || translations['en'];
  document.documentElement.lang = lang;
  if (dict.pageTitle) document.title = dict.pageTitle;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n; if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder; if (dict[key]) el.placeholder = dict[key];
  });
  renderPresets();
  localStorage.setItem('lang', lang);
}
langSelect.addEventListener('change', e => applyLanguage(e.target.value));

/* ======================================================
   CHUẨN VIETQR (EMVCo / NAPAS 247 + CRC16-CCITT)
====================================================== */
function normalizeAscii(str) {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/[^\x20-\x7E]/g, '')
    .trim();
}

function tlv(id, value) {
  return id + String(value.length).padStart(2, '0') + value;
}

function crc16Ccitt(str) {
  let crc = 0xFFFF;
  for (let i = 0; i < str.length; i++) {
    crc ^= str.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      if (crc & 0x8000) {
        crc = ((crc << 1) ^ 0x1021) & 0xFFFF;
      } else {
        crc = (crc << 1) & 0xFFFF;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

function buildVietQR(bankBin, accountNumber, amountRaw, memoRaw) {
  const cleanAccount = accountNumber.replace(/\s+/g, '');
  if (!bankBin || !cleanAccount) return '';

  const cleanAmount = String(amountRaw || '').replace(/[^\d]/g, '').replace(/^0+/, '');
  const cleanMemo = normalizeAscii(memoRaw || '').slice(0, 99);

  const beneficiary = tlv('00', bankBin) + tlv('01', cleanAccount);
  const merchantAccount = tlv('00', 'A000000727') + tlv('01', beneficiary) + tlv('02', 'QRIBFTTA');

  let payload = '';
  payload += tlv('00', '01');
  payload += tlv('01', cleanAmount ? '12' : '11');
  payload += tlv('38', merchantAccount);
  payload += tlv('53', '704');
  if (cleanAmount) payload += tlv('54', cleanAmount);
  payload += tlv('58', 'VN');
  if (cleanMemo) payload += tlv('62', tlv('08', cleanMemo));

  const dataToSign = payload + '6304';
  return dataToSign + crc16Ccitt(dataToSign);
}

/* ======================================================
   XỬ LÝ CHUYỂN TAB (TEMPLATE)
====================================================== */
let currentTab = 'text';
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const targetBtn = e.currentTarget;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.input-group').forEach(g => g.classList.remove('active'));
    const tab = targetBtn.dataset.tab;
    targetBtn.classList.add('active');
    document.getElementById(`group-${tab}`).classList.add('active');
    currentTab = tab;
    generateQRBase(); // Render lại ngay khi đổi tab
  });
});

function escapeWifiField(value) {
  return value.replace(/([\\;,:"])/g, '\\$1');
}

function escapeIcalText(value) {
  return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
}

function formatIcalDateTime(dtLocal) {
  if (!dtLocal) return '';
  return dtLocal.replace(/[-:]/g, '') + '00';
}

const wifiEncryptionSelect = document.getElementById('wifiEncryption');
const wifiPassInput = document.getElementById('wifiPass');
if (wifiEncryptionSelect && wifiPassInput) {
  wifiEncryptionSelect.addEventListener('change', () => {
    const isOpen = wifiEncryptionSelect.value === 'nopass';
    wifiPassInput.style.display = isOpen ? 'none' : 'block';
    generateQRBase();
  });
}

if (vietqrBankSelect) {
  vietqrBankSelect.addEventListener('change', generateQRBase);
}

if (getLocationBtn) {
  getLocationBtn.addEventListener('click', () => {
    const dict = getCurrentDict();
    if (!navigator.geolocation) {
      alert(dict.geoNotSupported);
      return;
    }
    const prevText = getLocationBtn.textContent;
    getLocationBtn.disabled = true;
    getLocationBtn.textContent = dict.locating;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        document.getElementById('geoLat').value = pos.coords.latitude.toFixed(6);
        document.getElementById('geoLng').value = pos.coords.longitude.toFixed(6);
        getLocationBtn.disabled = false;
        getLocationBtn.textContent = getCurrentDict().getLocation;
        generateQRBase();
      },
      () => {
        getLocationBtn.disabled = false;
        getLocationBtn.textContent = prevText;
        alert(getCurrentDict().geoDenied);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });
}

function getQRFormattedText() {
  if (currentTab === 'text') return document.getElementById('textInput').value.trim();
  if (currentTab === 'vietqr') {
    const bin = vietqrBankSelect ? vietqrBankSelect.value : '';
    const account = document.getElementById('vietqrAccount').value.trim();
    const amount = document.getElementById('vietqrAmount').value.trim();
    const memo = document.getElementById('vietqrMemo').value.trim();
    return buildVietQR(bin, account, amount, memo);
  }
  if (currentTab === 'wifi') {
    const ssid = document.getElementById('wifiSsid').value.trim();
    const encryption = wifiEncryptionSelect ? wifiEncryptionSelect.value : 'WPA';
    const pass = document.getElementById('wifiPass').value.trim();
    if (!ssid) return '';
    const safeSsid = escapeWifiField(ssid);
    if (encryption === 'nopass') return `WIFI:S:${safeSsid};T:nopass;;`;
    return `WIFI:S:${safeSsid};T:${encryption};P:${escapeWifiField(pass)};;`;
  }
  if (currentTab === 'vcard') {
    const name = document.getElementById('vcardName').value.trim();
    const phone = document.getElementById('vcardPhone').value.trim();
    const email = document.getElementById('vcardEmail').value.trim();
    if (!name && !phone) return ''; return `BEGIN:VCARD\nVERSION:3.0\nFN:${name}\nTEL:${phone}\nEMAIL:${email}\nEND:VCARD`;
  }
  if (currentTab === 'phone') {
    const phone = document.getElementById('phoneNumber').value.trim().replace(/\s+/g, '');
    if (!phone) return '';
    return `tel:${phone}`;
  }
  if (currentTab === 'email') {
    const to = document.getElementById('emailTo').value.trim();
    const sub = document.getElementById('emailSub').value.trim();
    const body = document.getElementById('emailBody').value.trim();
    if (!to) return ''; return `mailto:${to}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(body)}`;
  }
  if (currentTab === 'sms') {
    const phone = document.getElementById('smsPhone').value.trim();
    const msg = document.getElementById('smsMsg').value.trim();
    if (!phone) return ''; return `smsto:${phone}:${msg}`;
  }
  if (currentTab === 'geo') {
    const lat = document.getElementById('geoLat').value.trim();
    const lng = document.getElementById('geoLng').value.trim();
    const label = document.getElementById('geoLabel').value.trim();
    if (!lat || !lng) return '';
    if (label) return `geo:${lat},${lng}?q=${lat},${lng}(${encodeURIComponent(label)})`;
    return `geo:${lat},${lng}`;
  }
  if (currentTab === 'event') {
    const title = document.getElementById('eventTitle').value.trim();
    const start = formatIcalDateTime(document.getElementById('eventStart').value);
    const end = formatIcalDateTime(document.getElementById('eventEnd').value);
    const location = document.getElementById('eventLocation').value.trim();
    const desc = document.getElementById('eventDesc').value.trim();
    if (!title) return '';
    const lines = ['BEGIN:VEVENT', `SUMMARY:${escapeIcalText(title)}`];
    if (start) lines.push(`DTSTART:${start}`);
    if (end) lines.push(`DTEND:${end}`);
    if (location) lines.push(`LOCATION:${escapeIcalText(location)}`);
    if (desc) lines.push(`DESCRIPTION:${escapeIcalText(desc)}`);
    lines.push('END:VEVENT');
    return lines.join('\n');
  }
  return '';
}

/* ======================================================
   CẤU HÌNH THƯ VIỆN & DEBOUNCE
====================================================== */
const qrCode = new QRCodeStyling({
  width: 800, height: 800, margin: 0,
  qrOptions: { errorCorrectionLevel: 'H' },
  backgroundOptions: { color: "transparent" }, 
  imageOptions: { crossOrigin: "anonymous", margin: 15, imageSize: 0.3 }
});
let currentQRImage = null;
let currentLogoDataUrl = null;
let renderSeq = 0;

let typingTimer;
document.querySelectorAll('.qr-input').forEach(input => {
  input.addEventListener('input', () => {
    clearTimeout(typingTimer);
    typingTimer = setTimeout(generateQRBase, 350); 
  });
  if (input.type === 'datetime-local') {
    input.addEventListener('change', generateQRBase);
  }
});

document.querySelectorAll('#qrColor1, #qrColor2').forEach(input => {
  const onQrColorChange = () => {
    setActivePreset('');
    clearTimeout(typingTimer); typingTimer = setTimeout(generateQRBase, 200);
  };
  input.addEventListener('input', onQrColorChange);
  input.addEventListener('change', onQrColorChange);
});

document.querySelectorAll('#cornerSquareColor, #cornerDotColor').forEach(input => {
  const onEyeColorChange = () => {
    useCustomEyeColorCheckbox.checked = true;
    setActivePreset('');
    clearTimeout(typingTimer); typingTimer = setTimeout(generateQRBase, 200);
  };
  input.addEventListener('input', onEyeColorChange);
  input.addEventListener('change', onEyeColorChange);
});

document.querySelectorAll('#useGradient, #dotStyle, #cornerSquareStyle, #cornerDotStyle, #useCustomEyeColor').forEach(el => {
  el.addEventListener('change', () => {
    setActivePreset('');
    generateQRBase();
  });
});

/* ======================================================
   HÀM TẠO QR VÀ VẼ LÊN CANVAS
====================================================== */
function generateQRBase() {
  const text = getQRFormattedText();
  if (!text) {
    currentQRImage = null;
    previewCtx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);
    return; 
  }

  const color1 = document.getElementById('qrColor1').value;
  const color2 = document.getElementById('qrColor2').value;
  const useGradient = document.getElementById('useGradient').checked;
  const dotType = document.getElementById('dotStyle').value;

  const cornerSquareType = cornerSquareStyleSelect.value;
  const cornerDotType = cornerDotStyleSelect.value;
  const useCustomEyeColor = useCustomEyeColorCheckbox.checked;
  const eyeFrameColor = cornerSquareColorInput.value;
  const eyeDotColor = cornerDotColorInput.value;

  const gradientConfig = useGradient
    ? {
        type: "linear", rotation: 0.785398,
        colorStops: [{ offset: 0, color: color1 }, { offset: 1, color: color2 }]
      }
    : null;

  const dotsOptions = { type: dotType, color: color1, gradient: gradientConfig };

  const cornersSquareOptions = useCustomEyeColor
    ? { type: cornerSquareType, color: eyeFrameColor, gradient: null }
    : { type: cornerSquareType, color: color1, gradient: gradientConfig };

  const cornersDotOptions = useCustomEyeColor
    ? { type: cornerDotType, color: eyeDotColor, gradient: null }
    : { type: cornerDotType, color: color1, gradient: gradientConfig };

  qrCode.update({
    data: text,
    dotsOptions,
    cornersSquareOptions,
    cornersDotOptions,
    image: currentLogoDataUrl || null
  });

  const seq = ++renderSeq;
  qrCode.getRawData("png").then(blob => {
    if (!blob || seq !== renderSeq) return;
    const blobUrl = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(blobUrl);
      if (seq !== renderSeq) return;
      currentQRImage = img;
      updatePreviewCanvas();
    };
    img.onerror = () => URL.revokeObjectURL(blobUrl);
    img.src = blobUrl;
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
}

function getCanvasStyleOptions() {
  const scaleRatio = 800 / 220;
  const border = parseInt(borderSizeSelect.value, 10) * scaleRatio;
  const borderColor = borderColorInput.value;
  const radius = parseInt(radiusSelect.value, 10) * scaleRatio;
  const bgColor = document.getElementById('bgColor').value;
  const isTransparent = document.getElementById('transparentBg').checked;
  const size = 800 + border * 2;
  return { border, borderColor, radius, bgColor, isTransparent, size };
}

function updatePreviewCanvas() {
  const { border, borderColor, radius, bgColor, isTransparent, size } = getCanvasStyleOptions();
  previewCanvas.classList.toggle('transparent-preview', isTransparent);
  if (!currentQRImage) return;

  previewCanvas.width = size; previewCanvas.height = size;
  previewCtx.clearRect(0, 0, size, size);
  previewCtx.save();
  
  drawRoundedRect(previewCtx, 0, 0, size, size, radius);
  previewCtx.clip();

  if (!isTransparent) {
    previewCtx.fillStyle = border > 0 ? borderColor : bgColor; previewCtx.fill();
    if (border > 0) { previewCtx.fillStyle = bgColor; previewCtx.fillRect(border, border, 800, 800); }
  } else {
    if (border > 0) { previewCtx.lineWidth = border * 2; previewCtx.strokeStyle = borderColor; previewCtx.stroke(); }
  }

  previewCtx.drawImage(currentQRImage, border, border, 800, 800);
  previewCtx.restore();
}

document.querySelectorAll('#borderSize, #borderColor, #radiusSelect, #bgColor, #transparentBg').forEach(el => {
  el.addEventListener('change', () => { setActivePreset(''); updatePreviewCanvas(); });
  if (el.type === 'color') el.addEventListener('input', () => { setActivePreset(''); updatePreviewCanvas(); });
});

/* ======================================================
   SỰ KIỆN NÚT BẤM, SAO CHÉP & TẢI XUỐNG
====================================================== */
generateBtn.addEventListener('click', () => {
  const text = getQRFormattedText();
  if (!text) { alert(getCurrentDict().emptyAlert); return; }
  generateQRBase();
});

changeLogoBtn.addEventListener('click', () => logoInput.click());
logoInput.addEventListener('change', () => {
  if (!logoInput.files[0]) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    currentLogoDataUrl = e.target.result;
    logoPreview.src = currentLogoDataUrl; logoPreview.style.display = 'block';
    generateQRBase(); 
  };
  reader.readAsDataURL(logoInput.files[0]);
});
removeLogoBtn.addEventListener('click', () => {
  logoInput.value = ''; currentLogoDataUrl = null;
  logoPreview.src = ''; logoPreview.style.display = 'none';
  generateQRBase();
});

// TẢI PNG
downloadBtn.addEventListener('click', () => {
  if (!currentQRImage || !previewCanvas.width) return;
  const link = document.createElement('a');
  link.download = `qr-code-${Math.floor(Date.now() / 1000)}.png`;
  link.href = previewCanvas.toDataURL('image/png'); link.click();
});

// TẢI JPG (Xử lý lót nền trắng nếu đang ở chế độ trong suốt)
downloadJpgBtn.addEventListener('click', () => {
  if (!currentQRImage || !previewCanvas.width) return;
  
  const tempCanvas = document.createElement('canvas');
  tempCanvas.width = previewCanvas.width;
  tempCanvas.height = previewCanvas.height;
  const tempCtx = tempCanvas.getContext('2d');
  
  tempCtx.fillStyle = '#ffffff';
  tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
  tempCtx.drawImage(previewCanvas, 0, 0);

  const link = document.createElement('a');
  link.download = `qr-code-${Math.floor(Date.now() / 1000)}.jpg`;
  link.href = tempCanvas.toDataURL('image/jpeg', 1.0);
  link.click();
});

// TẢI SVG (Giữ nguyên nền, viền, bo góc và logo nhúng)
downloadSvgBtn.addEventListener('click', async () => {
  if (!currentQRImage) return;
  const rawBlob = await qrCode.getRawData("svg");
  if (!rawBlob) return;

  const rawSvg = (await rawBlob.text()).replace(/<\?xml[^>]*\?>\s*/i, '').trim();
  const { border, borderColor, radius, bgColor, isTransparent, size } = getCanvasStyleOptions();

  let bgMarkup = '';
  if (!isTransparent) {
    bgMarkup += `<rect x="0" y="0" width="${size}" height="${size}" fill="${border > 0 ? borderColor : bgColor}"/>`;
    if (border > 0) {
      bgMarkup += `<rect x="${border}" y="${border}" width="800" height="800" fill="${bgColor}"/>`;
    }
  } else if (border > 0) {
    bgMarkup += `<rect x="0" y="0" width="${size}" height="${size}" rx="${radius}" ry="${radius}" fill="none" stroke="${borderColor}" stroke-width="${border * 2}"/>`;
  }

  const wrappedSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <defs>
    <clipPath id="outer-qr-clip">
      <rect x="0" y="0" width="${size}" height="${size}" rx="${radius}" ry="${radius}"/>
    </clipPath>
  </defs>
  <g clip-path="url(#outer-qr-clip)">
    ${bgMarkup}
    <svg x="${border}" y="${border}" width="800" height="800">${rawSvg}</svg>
  </g>
</svg>`;

  const svgBlob = new Blob([wrappedSvg], { type: 'image/svg+xml;charset=utf-8' });
  const svgUrl = URL.createObjectURL(svgBlob);
  const link = document.createElement('a');
  link.download = `qr-vector-${Math.floor(Date.now() / 1000)}.svg`;
  link.href = svgUrl;
  link.click();
  setTimeout(() => URL.revokeObjectURL(svgUrl), 1000);
});

// SAO CHÉP ẢNH QR VÀO CLIPBOARD
let copyFeedbackTimer;
copyBtn.addEventListener('click', () => {
  if (!currentQRImage || !previewCanvas.width) return;
  const dict = getCurrentDict();

  if (!navigator.clipboard || typeof ClipboardItem === 'undefined') {
    alert(dict.copyError);
    return;
  }

  previewCanvas.toBlob(async (blob) => {
    if (!blob) return;
    try {
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      copyBtn.textContent = getCurrentDict().copySuccess;
      copyBtn.classList.add('copied');
      clearTimeout(copyFeedbackTimer);
      copyFeedbackTimer = setTimeout(() => {
        copyBtn.textContent = getCurrentDict().copyQr;
        copyBtn.classList.remove('copied');
      }, 2000);
    } catch (err) {
      console.error('Copy failed:', err);
      alert(getCurrentDict().copyError);
    }
  }, 'image/png');
});

// CHIA SẺ
shareBtn.addEventListener('click', async () => {
  if (!currentQRImage || !previewCanvas.width || !navigator.share) return;
  previewCanvas.toBlob(async (blob) => {
    try {
      await navigator.share({ title: getCurrentDict().shareTitle, files: [new File([blob], 'qr-code.png', { type: 'image/png' })] });
    } catch (err) { console.log('Hủy chia sẻ', err); }
  });
});

/* ======================================================
   KHỞI ĐỘNG ỨNG DỤNG
====================================================== */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('[id^="year"]').forEach(el => { el.textContent = new Date().getFullYear(); });
  if (!navigator.share) shareBtn.style.display = 'none';

  populateBanks();
  const defaultLang = localStorage.getItem('lang') || 'vi';
  langSelect.value = defaultLang;
  applyLanguage(defaultLang);

  // TỰ ĐỘNG TẠO QR DEMO ĐỂ CỘT PHẢI KHÔNG BỊ TRỐNG
  generateQRBase();
});

/* ======================================================
   HIỆU ỨNG THỜI TIẾT (GIỮ NGUYÊN)
====================================================== */
(function () {
    const container = document.getElementById('petals-container');
    if (!container) return; const month = new Date().getMonth() + 1; if (month < 1 || month > 2) return;
    const isMobile = window.innerWidth <= 600; const CONFIG = { interval: isMobile ? 900 : 350, minDuration: isMobile ? 10 : 6, maxDuration: isMobile ? 16 : 9, initialCount: isMobile ? 4 : 10 };
    function createPetal() {
        const petal = document.createElement('div'); petal.className = 'petal';
        const size = Math.random() * 4 + 6; const duration = Math.random() * (CONFIG.maxDuration - CONFIG.minDuration) + CONFIG.minDuration;
        petal.style.left = Math.random() * 100 + 'vw'; petal.style.width = size + 'px'; petal.style.height = size * 1.3 + 'px'; petal.style.animationDuration = duration + 's'; petal.style.opacity = Math.random() * 0.3 + 0.35; petal.style.transform = `rotate(${Math.random() * 360}deg)`;
        container.appendChild(petal); setTimeout(() => petal.remove(), (duration + 2) * 1000);
    }
    setInterval(createPetal, CONFIG.interval); for (let i = 0; i < CONFIG.initialCount; i++) setTimeout(createPetal, i * 400);
})();
(function () {
  const snowContainer = document.getElementById('snow-container');
  if (!snowContainer) return; const month = new Date().getMonth() + 1; if (!(month === 12 || month === 1)) return;
  const isMobile = window.innerWidth <= 600; const CONFIG = { interval: isMobile ? 900 : 300, minDuration: isMobile ? 12 : 6, maxDuration: isMobile ? 18 : 10, minSize: isMobile ? 3 : 4, maxSize: isMobile ? 6 : 8, initialCount: isMobile ? 5 : 14 };
  function spawnSnow() {
    const snow = document.createElement('div'); snow.className = 'snowflake';
    const size = Math.random() * (CONFIG.maxSize - CONFIG.minSize) + CONFIG.minSize; const duration = Math.random() * (CONFIG.maxDuration - CONFIG.minDuration) + CONFIG.minDuration;
    snow.style.width = size + 'px'; snow.style.height = size + 'px'; snow.style.left = Math.random() * 100 + 'vw'; snow.style.animationDuration = duration + 's'; snow.style.opacity = Math.random() * 0.4 + 0.4;
    snowContainer.appendChild(snow); setTimeout(() => snow.remove(), (duration + 2) * 1000);
  }
  setInterval(spawnSnow, CONFIG.interval); for (let i = 0; i < CONFIG.initialCount; i++) setTimeout(spawnSnow, i * 350);
})();
