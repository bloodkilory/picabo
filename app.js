(() => {
  const I18N = {
    "zh-Hans": {
      docTitle: "Picabo — 长截图拼接 · 纯本地处理",
      navFeatures: "核心功能",
      navPrivacy: "隐私承诺",
      navFaq: "常见问题",
      navPolicy: "隐私政策",
      navDownload: "App Store 下载",
      eyebrow: "纯本地长截图拼接工具",
      heroTitle: '拼成<br>一张<span class="accent-word">长图</span>',
      heroDesc: "纵向或横向自由拼接，保留每张图片完整画幅并自动对齐尺寸。支持 ReplayKit 滚动录屏自动拼长图、电影/剧集台词拼图、系统分享扩展与剪贴板粘贴、智能去重叠排序、6 种装饰边框与个人常用预设、微机械操作音效、离线 OCR 与人脸/头像自动打码、水印、智能避字轮播切图及 PDF 导出。",
      heroCta: "在 App Store 下载",
      heroAndroid: "下载 Android APK",
      heroSecondary: "探索核心功能",
      meta1: "无需相册读取权限",
      meta2: "不限张数",
      meta3: "100% 本地处理",
      dirV: "纵向拼接",
      dirH: "横向拼接",
      phaseScatter: "不同画幅散落素材",
      phaseAlign: "自动对齐并无缝拼合",
      featKicker: "CORE CAPABILITIES",
      featTitle: "不止拼长图，每一步都恰到好处",
      featSub: "从聊天记录、操作步骤教程到证件正反面合拼，把常用的后处理收进一套干净顺手的界面里。",
      f1Title: "不限画幅长图与智能去重叠",
      f1Desc: "没有拼图画框限制，横竖图片自由混拼。自动识别连续滚动截图的重叠部分和重复状态栏，选图顺序打乱也能自动排正，还支持一键加 1、2、3 步骤序号。",
      f2Title: "6 种装饰边框样式与预设",
      f2Desc: "邮票、花边、胶片、票根、画框、缝线六种装饰样式，严格作用于边框区域，绝不裁切图片内容；支持保存并一键套用个人常用预设（含边框、圆角、底纹、水印与切图比例）。",
      f3Title: "连续曲率平滑圆角",
      f3Desc: "采用接近系统图标的平滑圆角曲线，拒绝生硬拐点。支持整体外框圆角与单图四角同步跟随，搭配机械阻尼旋钮直观微调。",
      f4Title: "离线 OCR 与人脸自动打码",
      f4Desc: "离线自动识别证件号、手机号、邮箱及正脸/侧脸头像，支持高斯模糊、马赛克、涂黑三样式切换与打码块拖拽移动/拉角缩放，搭配箭头、方框、局部高亮与文字标签。",
      f5Title: "证件合拼与防盗水印",
      f5Desc: "将证件正反面合拼为一张高清图或单页 PDF，全图平铺斜向文字水印，内置「仅供办理业务使用」「仅供身份验证」「复印无效」快捷词。",
      capLong: "多图长截图全景 · 自动标注步骤序号",
      capBorder: "6 种装饰边框样式 · 刻度滑杆精准控制留白",
      capCorner: "连续曲率平滑圆角 · 机械阻尼旋钮微调",
      capRedact: "本地 OCR 自动打码与手动马赛克 · 轻点即可清除",
      capWatermark: "证件正反面合拼 · 一键铺满斜向文字水印",
      c1Title: "原图、避字切图与 PDF 导出",
      c1Desc: "提供原图、高清、标准、小图四档，支持透明 PNG、3:4 / 4:5 智能避字轮播切图（可拖线微调）与单页 PDF。",
      c2Title: "适配 iPad 与 iPhone Duo 折叠屏",
      c2Desc: "大屏与展开态自动切换双栏工作台，左侧编辑画布、右侧全局缩略预览与参数面板同步联动。",
      c3Title: "自动取图色与照片模糊底纹",
      c3Desc: "除精选纯色与图案底纹外，可一键提取照片主色或生成柔和模糊底纹。",
      c4Title: "完整支持多国语言",
      c4Desc: "深度适配简体中文、繁体中文、英语、日语、韩语与西班牙语等主流语言。",
      privKicker: "ON-DEVICE PRIVACY",
      privTitle: "你的照片，永远只留在你的手机上",
      privDesc: "无论是聊天记录、转账凭证还是个人证件，Picabo 所有拼接、OCR 打码、水印与导出均 100% 在设备本地完成，不上传任何图片，无账号无广告无追踪。",
      privBtn: "阅读完整隐私政策 →",
      m1Label: "零图片上传",
      m1Desc: "所有图像处理与 OCR 识别均在设备本地运行，不向任何服务器上传照片或编辑记录。",
      m2Label: "无广告无追踪",
      m2Desc: "仅依赖系统原生框架，无账号体系、无第三方分析 SDK，不采集设备标识与位置信息。",
      m3Val: "仅所选",
      m3Label: "最小化相册权限",
      m3Desc: "通过系统照片选择器读图，无法浏览整个相册；保存成品时仅申请「添加到照片」写入权限。",
      faqKicker: "SUPPORT & FAQ",
      faqTitle: "常见问题与技术支持",
      q1: "图片会上传到云端服务器吗？",
      a1: "不会。Picabo 所有拼接、去重叠、OCR 自动打码、水印和导出均在你的设备本地完成，绝不上传任何图片。",
      q2: "为什么只请求「添加到照片」权限？",
      a2: "选图使用的是系统照片选择器，只有你主动勾选的照片才会临时交给 Picabo 处理，App 无法读取相册里的其他照片；仅在保存成品图片到相册时才需要写入权限。",
      q3: "连续截屏时选图顺序乱了怎么办？",
      a3: "在纵向拼接状态下，Picabo 会自动检测同尺寸截图之间的重叠区域，点击去重叠即可自动去除重复内容与状态栏，同时把打乱的顺序恢复为正确的滚动顺序，并支持一键还原。",
      q4: "导出的图片清晰吗？支持轮播切图和 PDF 吗？",
      a4: "支持原图、高清、标准、小图四档质量。直角图输出高品质 JPEG，圆角或镂空边框自动输出无损透明 PNG；还支持 3:4 / 4:5 智能避字切分线（自动避开文字行并可手动微调）或导出单页 PDF。",
      q5: "需要登录账号或按月订阅吗？",
      a5: "不需要。Picabo 无账号系统、无广告、无周期性订阅；核心拼接免费使用，iOS 高级装饰、自动打码、切图与 PDF 导出可免费实时预览，一次买断永久解锁 Pro。",
      contactTitle: "联系我们",
      contactDesc: "如果你在使用 Picabo 时遇到问题、有新功能建议，或需要技术支持，欢迎随时发送邮件联系开发者。",
      copyBtn: "复制",
      copiedBtn: "已复制",
      contactNote: "反馈问题时可顺带说明设备型号与系统版本，有助于更快定位。",
      rights: "保留所有权利。"
    },
    "zh-Hant": {
      docTitle: "Picabo — 長截圖拼接 · 純本機處理",
      navFeatures: "核心功能",
      navPrivacy: "隱私承諾",
      navFaq: "常見問題",
      navPolicy: "隱私權政策",
      navDownload: "App Store 下載",
      eyebrow: "純本機長截圖拼接工具",
      heroTitle: '拼成<br>一張<span class="accent-word">長圖</span>',
      heroDesc: "縱向或橫向自由拼接，保留每張圖片完整畫幅並自動對齊尺寸。支援 ReplayKit 捲動錄影自動拼長圖、電影/劇集台詞拼圖、系統分享擴充與剪貼簿貼上、智慧去重疊排序、6 種裝飾邊框與常用預設、微機械操作音效、離線 OCR 與臉部自動打碼、浮水印、智慧避字切圖與 PDF 匯出。",
      heroCta: "在 App Store 下載",
      heroAndroid: "下載 Android APK",
      heroSecondary: "探索核心功能",
      meta1: "無需相簿讀取權限",
      meta2: "不限張數",
      meta3: "100% 本機處理",
      dirV: "縱向拼接",
      dirH: "橫向拼接",
      phaseScatter: "不同畫幅散落素材",
      phaseAlign: "自動對齊並無縫拼合",
      featKicker: "CORE CAPABILITIES",
      featTitle: "不只拼長圖，每一步都恰到好處",
      featSub: "從聊天記錄、操作步驟教學到證件正反面合拼，把常用的後製收進一套俐落順手的介面裡。",
      f1Title: "不限畫幅長圖與智慧去重疊",
      f1Desc: "沒有拼圖畫框限制，橫豎圖片自由混拼。自動辨識連續捲動截圖的重疊部分和重複狀態列，選圖順序打亂也能自動排正，還支援一鍵加入 1、2、3 步驟序號。",
      f2Title: "6 種裝飾邊框樣式與預設",
      f2Desc: "郵票、花邊、底片、票根、畫框、縫線六種裝飾樣式，嚴格作用於邊框區域，絕不裁切圖片內容；支援自由開關圖片間距與場景一鍵預設。",
      f3Title: "連續曲率平滑圓角",
      f3Desc: "採用接近系統圖示的平滑圓角曲線，拒絕生硬轉折。支援外框圓角與單圖四角同步跟隨，搭配機械阻尼旋鈕直覺微調。",
      f4Title: "離線 OCR 與臉部自動打碼",
      f4Desc: "離線自動偵測證件號、手機號碼、信箱與正臉/側臉頭像，支援高斯模糊、馬賽克、塗黑三樣式切換與打碼塊拖曳移動/拉角縮放，搭配箭頭、方框、局部高亮與文字標籤。",
      f5Title: "證件合拼與防盜浮水印",
      f5Desc: "將證件正反面合拼為一張高畫質圖或單頁 PDF，全圖平鋪斜向文字浮水印，內建常用聲明快捷詞。",
      capLong: "多圖長截圖全景 · 自動標註步驟序號",
      capBorder: "6 種裝飾邊框樣式 · 刻度滑桿精準控制留白",
      capCorner: "連續曲率平滑圓角 · 機械阻尼旋鈕微調",
      capRedact: "本機 OCR 自動打碼與手動馬賽克 · 點一下即可清除",
      capWatermark: "證件正反面合拼 · 一鍵鋪滿斜向文字浮水印",
      c1Title: "原圖、避字切圖與 PDF 匯出",
      c1Desc: "提供原圖、高畫質、標準、小圖四檔，支援透明 PNG、3:4 / 4:5 智慧避字輪播切圖（可拖線微調）與單頁 PDF。",
      c2Title: "適配 iPad 與 iPhone Duo 折疊螢幕",
      c2Desc: "大螢幕與展開態自動切換雙欄工作台，左側編輯畫布、右側全域縮圖預覽與參數面板同步聯動。",
      c3Title: "自動取圖色與照片模糊底紋",
      c3Desc: "除精選純色與圖案底紋外，可一鍵提取照片主色或產生柔和模糊底紋。",
      c4Title: "完整支援多國語言",
      c4Desc: "深度適配繁體中文、簡體中文、英語、日語、韓語與西班牙語。",
      privKicker: "ON-DEVICE PRIVACY",
      privTitle: "你的照片，永遠只留在你的手機上",
      privDesc: "無論是聊天記錄、轉帳憑證還是個人證件，Picabo 所有拼接、OCR 打碼、浮水印與匯出均 100% 在裝置本機完成，不上傳任何圖片，無帳號無廣告無追蹤。",
      privBtn: "閱讀完整隱私權政策 →",
      m1Label: "零圖片上傳",
      m1Desc: "所有影像處理與 OCR 辨識均在本機執行，不向任何伺服器上傳照片或使用記錄。",
      m2Label: "無廣告無追蹤",
      m2Desc: "僅依賴系統原生框架，無帳號體系、無第三方分析 SDK，不蒐集裝置識別與位置資訊。",
      m3Val: "僅所選",
      m3Label: "最小化相簿權限",
      m3Desc: "透過系統照片選擇器讀圖，無法瀏覽整個相簿；儲存成品時僅申請「加入照片」寫入權限。",
      faqKicker: "SUPPORT & FAQ",
      faqTitle: "常見問題與技術支援",
      q1: "圖片會上傳到雲端伺服器嗎？",
      a1: "不會。Picabo 所有拼接、去重疊、OCR 自動打碼、浮水印和匯出均在你的裝置本機完成，絕不上傳任何圖片。",
      q2: "為什麼只要求「加入照片」權限？",
      a2: "選圖使用系統照片選擇器，只有你主動勾選的照片才會暫時交給 Picabo 處理，App 無法讀取相簿裡的其他照片；僅在儲存成品到相簿時需要寫入權限。",
      q3: "連續截圖時選圖順序亂了怎麼辦？",
      a3: "在縱向拼接狀態下，Picabo 會自動偵測同尺寸截圖之間的重疊區域，點擊去重疊即可移除重複內容與狀態列並恢復正確順序，且支援一鍵復原。",
      q4: "匯出的圖片清晰嗎？支援輪播切圖和 PDF 嗎？",
      a4: "支援原圖、高畫質、標準、小圖四檔品質；圓角或鏤空邊框自動輸出無損透明 PNG，並支援 3:4 / 4:5 智慧避字切分線（可手動微調）與單頁 PDF。",
      q5: "需要登入帳號或按月訂閱嗎？",
      a5: "不需要。Picabo 無帳號、無廣告、無訂閱；核心拼接免費使用，iOS 進階裝飾、自動打碼、切圖與 PDF 匯出可免費即時預覽，一次買斷永久解鎖 Pro。",
      contactTitle: "聯絡我們",
      contactDesc: "如果你在使用 Picabo 時遇到問題、有新功能建議或需要技術支援，歡迎隨時寄信聯絡開發者。",
      copyBtn: "複製",
      copiedBtn: "已複製",
      contactNote: "回報問題時可附上裝置型號與系統版本，有助於更快定位。",
      rights: "保留所有權利。"
    },
    en: {
      docTitle: "Picabo — Long Screenshot Stitch · 100% On-Device",
      navFeatures: "Features",
      navPrivacy: "Privacy",
      navFaq: "FAQ",
      navPolicy: "Privacy Policy",
      navDownload: "App Store",
      eyebrow: "On-Device Long Screenshot Stitcher",
      heroTitle: 'Stitch<br><span class="accent-word">together.</span>',
      heroDesc: "Stack photos vertically or side by side with ReplayKit scroll capture, movie subtitle stitch, Share Extension, and clipboard paste. Smart overlap trimming, 6 frames, custom presets, tactile sound, offline OCR & face auto-redact, watermarks, smart line-avoiding slices, and PDF export.",
      heroCta: "Download on App Store",
      heroAndroid: "Download Android APK",
      heroSecondary: "Explore Features",
      meta1: "No full library access",
      meta2: "Unlimited photos",
      meta3: "100% On-device",
      dirV: "Tall",
      dirH: "Wide",
      phaseScatter: "Mixed aspect ratios",
      phaseAlign: "Aligned & stitched seamlessly",
      featKicker: "CORE CAPABILITIES",
      featTitle: "Everything you need after taking screenshots",
      featSub: "From chat histories and step-by-step guides to front-and-back ID cards, crafted into a crisp, distraction-free workflow.",
      f1Title: "Unbounded Stitching & Smart Trim",
      f1Desc: "Combine portrait and landscape shots with automatic alignment. Detects overlapping scroll captures and repeated status bars, restores scroll order even if picked out of order, and adds 1-2-3 step badges.",
      f2Title: "6 Tactile Frame Styles & Presets",
      f2Desc: "Stamp, Scallop, Film, Ticket, Frame, and Stitch. Every decoration lives strictly inside the border margin without ever cropping your photos, plus one-tap scene presets.",
      f3Title: "Continuous-Curvature Smooth Corners",
      f3Desc: "Super-smooth G2-style rounded corners matching native icon geometry. Round the outer frame or sync every individual image with a tactile dial.",
      f4Title: "Offline OCR & Face Auto-Redact",
      f4Desc: "Detect IDs, phone numbers, emails, and front/side faces 100% offline. Switch between Gaussian blur, mosaic, or blackout, drag blocks to move or resize corners, and add arrows, boxes, spotlight, or labels.",
      f5Title: "ID Cards & Tiled Watermarks",
      f5Desc: "Combine front and back of any card into one high-res image or single-page PDF, overlaid with diagonal anti-misuse watermarks and quick presets.",
      capLong: "Full long-image overview with automatic step numbers",
      capBorder: "6 decorative frame styles with precision border width ruler",
      capCorner: "Smooth continuous corners controlled by a tactile dial",
      capRedact: "Offline OCR auto-redact and manual mosaic blocks",
      capWatermark: "Tiled diagonal text watermarks for IDs and documents",
      c1Title: "Original, Smart Slices & PDF",
      c1Desc: "Choose Original, High, Standard, or Small quality, transparent PNG, 3:4 / 4:5 smart line-avoiding slices with draggable cuts, or single-page PDF.",
      c2Title: "iPad & iPhone Duo Ready",
      c2Desc: "Split-screen workspace on iPad and unfolded iPhone Duo puts your stitched canvas beside live controls and a quick-jump overview.",
      c3Title: "Auto Color Match & Photo Backdrops",
      c3Desc: "Extract a soft matching color directly from your photo, pick solid tones, or blur any photo into a seamless backdrop.",
      c4Title: "Multilingual Experience",
      c4Desc: "Thoughtfully localized in English, Japanese, Korean, Spanish, Traditional Chinese, Simplified Chinese, and more.",
      privKicker: "ON-DEVICE PRIVACY",
      privTitle: "Your photos never leave your device",
      privDesc: "Chat logs, receipts, or personal IDs—every stitch, OCR redaction, watermark, and export runs 100% locally on your device. Zero image uploads, no accounts, no ads, and no analytics.",
      privBtn: "Read Privacy Policy →",
      m1Label: "Zero Uploads",
      m1Desc: "All image rendering and OCR run strictly on-device. Photos and edits are never sent to any server.",
      m2Label: "No Ads or Trackers",
      m2Desc: "Built purely on native system frameworks with no accounts or third-party tracking SDKs.",
      m3Val: "Selected",
      m3Label: "Minimal Photo Access",
      m3Desc: "Uses the system photo picker so Picabo only sees images you pick, and requests add-only access when saving.",
      faqKicker: "SUPPORT & FAQ",
      faqTitle: "FAQ & Support",
      q1: "Are my images uploaded to any server?",
      a1: "No. Every stitch, overlap trim, offline OCR redaction, watermark, and export happens strictly on your device.",
      q2: "Why does Picabo only ask for “Add to Photos” permission?",
      a2: "Picabo uses the system photo picker, meaning it only receives the specific images you check. Write-only permission is requested solely to save your exported result.",
      q3: "What if I pick scrolling screenshots out of order?",
      a3: "In Tall mode, Picabo automatically detects overlapping regions across matching screenshots, trims repeated headers/footers, and puts them back in the correct scroll order—with one-tap undo.",
      q4: "Can I export at original quality, carousel slices, or PDF?",
      a4: "Yes. Export full-res JPEG/PNG, split tall images with smart line-avoiding 3:4 or 4:5 cuts you can drag to adjust, or export a single-page PDF.",
      q5: "Is an account or subscription required?",
      a5: "No. There are no accounts, no ads, and no subscriptions. Core stitching is free; preview every Pro tool live and unlock all Pro features forever with a single one-time purchase.",
      contactTitle: "Contact Support",
      contactDesc: "Questions, bug reports, or feature ideas? Reach out to the developer directly by email.",
      copyBtn: "Copy",
      copiedBtn: "Copied",
      contactNote: "Including your device model and OS version helps us troubleshoot faster.",
      rights: "All rights reserved."
    },
    ja: {
      docTitle: "Picabo — 長いスクリーンショット連結 · 完全端末内処理",
      navFeatures: "主な機能",
      navPrivacy: "プライバシー",
      navFaq: "よくある質問",
      navPolicy: "プライバシーポリシー",
      navDownload: "App Store",
      eyebrow: "完全オフラインの長文スクショ連結ツール",
      heroTitle: 'つなげて<br><span class="accent-word">1 枚に。</span>',
      heroDesc: "ReplayKit スクロール録画自動連結・セリフ連結・共有拡張・クリップボード貼付に対応。縦横自在に連結し、重なり自動削除、6 種の装飾枠・マイプリセット・精密操作音、オフライン OCR と顔自動隠蔽、透かし、文字回避 SNS 分割・PDF に対応。",
      heroCta: "App Store で入手",
      heroAndroid: "Android APK を入手",
      heroSecondary: "機能を見る",
      meta1: "写真アクセス不要",
      meta2: "枚数無制限",
      meta3: "100% 端末内で処理",
      dirV: "縦につなぐ",
      dirH: "横につなぐ",
      phaseScatter: "比率の異なる画像",
      phaseAlign: "自動整列してシームレスに結合",
      featKicker: "CORE CAPABILITIES",
      featTitle: "つなぐだけで終わらない、ちょうどいい仕上げ",
      featSub: "トーク履歴、操作手順ガイド、証明書の両面まとめまで、よく使う仕上げをすっきり 1 つに。",
      f1Title: "サイズ制限なしの連結 & 重なり自動削除",
      f1Desc: "縦長と横長の混在も OK。連続スクショの重なりとステータスバーを自動検出し、選ぶ順番がばらばらでも自動で並べ替えます。1・2・3 ステップ番号もワンタップ。",
      f2Title: "6 種の装飾枠スタイル & プリセット",
      f2Desc: "切手・スカラップ・フィルム・チケット・額縁・ステッチの 6 種。写真を一切切り取らず余白だけを飾り、シーン別プリセットで素早く仕上げられます。",
      f3Title: "なめらかな連続曲率の角丸",
      f3Desc: "iOS アイコンのように自然につながる角丸カーブ。外枠と各写真の角丸をダイヤル操作で直感的に微調整できます。",
      f4Title: "端末内 OCR & 顔自動モザイク",
      f4Desc: "証明書番号・電話番号・メールや正面/横顔の顔をオフライン検出。ぼかし・モザイク・黒塗り切替、ブロック移動/角リサイズ、矢印・枠・ハイライト・文字にも対応。",
      f5Title: "証明書まとめ & 斜め透かし",
      f5Desc: "証明書の表裏を 1 枚の高画質画像や 1 ページ PDF にまとめ、「本手続き専用」「本人確認専用」などの透かしを全面に入れられます。",
      capLong: "長いスクショ全体プレビュー · ステップ番号付き",
      capBorder: "6 種の装飾枠スタイル · 繊細な幅調整スライダー",
      capCorner: "なめらかな角丸 · ダイヤルで直感的に調整",
      capRedact: "オフライン OCR 自動モザイク & 手動マスキング",
      capWatermark: "証明書の表裏まとめ · 全面斜め透かし",
      c1Title: "原画・文字回避分割・PDF",
      c1Desc: "4 段階画質、透過 PNG、文字行を避けて調整できる 3:4 / 4:5 分割、1 ページ PDF 書き出しに対応。",
      c2Title: "iPad・iPhone Duo に最適化",
      c2Desc: "大画面や展開状態では左右 2 カラム構成に自動切替。プレビューを見ながら快適に調整できます。",
      c3Title: "写真の色抽出 & ぼかし背景",
      c3Desc: "写真からなじむ色を自動抽出したり、好きな写真をぼかしたシームレス背景にできます。",
      c4Title: "多言語フル対応",
      c4Desc: "日本語、英語、韓国語、スペイン語、繁体字・簡体字中国語を自然にローカライズ。",
      privKicker: "ON-DEVICE PRIVACY",
      privTitle: "あなたの写真は、ずっと端末の中だけ",
      privDesc: "トーク履歴も証明書も、連結・OCR 自動モザイク・透かし・書き出しはすべて端末内で完結。画像のアップロードやアカウント登録、広告、トラッキングは一切ありません。",
      privBtn: "プライバシーポリシーを見る →",
      m1Label: "画像アップロードゼロ",
      m1Desc: "画像処理も OCR もすべて端末内。写真や編集履歴が外部サーバーへ送られることはありません。",
      m2Label: "広告・追跡なし",
      m2Desc: "OS 標準フレームワークのみで構築。アカウント不要、サードパーティ分析 SDK もゼロ。",
      m3Val: "選択分のみ",
      m3Label: "最小限の写真アクセス",
      m3Desc: "システムの写真ピッカーで選んだ画像だけを読み込み、保存時のみ追加権限を使用します。",
      faqKicker: "SUPPORT & FAQ",
      faqTitle: "よくある質問とサポート",
      q1: "写真はサーバーにアップロードされますか？",
      a1: "いいえ。連結、重なり削除、OCR 自動モザイク、透かし、書き出しはすべて端末内で完結します。",
      q2: "写真ライブラリ全体の権限を求めないのはなぜですか？",
      a2: "システム標準の選択画面を使うため、選んだ写真だけを処理します。保存時のみ「写真に追加」権限を使用します。",
      q3: "スクショを選ぶ順番を間違えても大丈夫ですか？",
      a3: "縦連結モードなら同じサイズのスクショの重なりを自動検出し、重複部分を削りつつ正しい順番へ自動で並べ替えます。",
      q4: "高画質や SNS 分割、PDF に対応していますか？",
      a4: "はい。原画を含む 4 段階画質、透過 PNG、文字行を避ける 3:4 / 4:5 分割ライン調整、1 ページ PDF に対応しています。",
      q5: "アカウントや月額サブスクは必要ですか？",
      a5: "不要です。基本連結は無料、装飾・OCR 自動モザイク・分割・PDF はリアルタイムで無料試用でき、1 回だけの買い切りで Pro を永久解除できます。",
      contactTitle: "お問い合わせ",
      contactDesc: "不具合報告やご要望、サポートが必要な場合はメールでお気軽にご連絡ください。",
      copyBtn: "コピー",
      copiedBtn: "コピー済み",
      contactNote: "機種名と OS バージョンを添えていただくと確認がスムーズです。",
      rights: "All rights reserved."
    },
    ko: {
      docTitle: "Picabo — 긴 스크린샷 이어붙이기 · 100% 기기 내 처리",
      navFeatures: "핵심 기능",
      navPrivacy: "개인정보 보호",
      navFaq: "자주 묻는 질문",
      navPolicy: "개인정보 처리방침",
      navDownload: "App Store",
      eyebrow: "100% 오프라인 긴 스크린샷 이어붙이기",
      heroTitle: '이어 붙여<br><span class="accent-word">한 장으로.</span>',
      heroDesc: "ReplayKit 스크롤 녹화 자동 연결·대사 이어붙이기·공유 확장·클립보드 붙여넣기 지원. 세로·가로 연결, 겹침 자동 제거, 6가지 테두리·프리셋·미세 기계음, 오프라인 OCR 및 얼굴 자동 가리기, 워터마크, 글자 회피 분할 및 PDF 저장까지 한 번에.",
      heroCta: "App Store에서 받기",
      heroAndroid: "Android APK 받기",
      heroSecondary: "기능 살펴보기",
      meta1: "사진 접근 권한 불필요",
      meta2: "매수 무제한",
      meta3: "100% 기기 내 처리",
      dirV: "세로 연결",
      dirH: "가로 연결",
      phaseScatter: "비율이 다른 이미지",
      phaseAlign: "자동 정렬 및 자연스러운 결합",
      featKicker: "CORE CAPABILITIES",
      featTitle: "스크린샷 정리, 필요한 마감만 깔끔하게",
      featSub: "대화 캡처, 단계별 가이드, 신분증 앞뒷면 합치기까지 자주 쓰는 편집을 한 화면에 담았습니다.",
      f1Title: "제한 없는 이어붙이기 & 스마트 겹침 제거",
      f1Desc: "세로·가로 사진도 자유롭게 합칩니다. 연속 캡처의 겹친 부분과 상태 막대를 자동 제거하고, 섞어 골라도 올바른 순서로 자동 정렬합니다.",
      f2Title: "6가지 꾸미기 테두리 & 프리셋",
      f2Desc: "우표, 물결, 필름, 티켓, 액자, 스티치 6가지 테두리. 사진은 한 픽셀도 잘라내지 않고 여백만 꾸미며, 상황별 프리셋으로 빠르게 완성합니다.",
      f3Title: "연속 곡률의 부드러운 모서리",
      f3Desc: "iOS 아이콘처럼 매끄러운 연속 곡률 모서리. 다이얼을 돌려 전체 외곽과 개별 사진의 모서리를 직관적으로 조절할 수 있습니다.",
      f4Title: "오프라인 OCR & 얼굴 자동 가리기",
      f4Desc: "기기 내에서 신분증·전화번호·이메일 및 정면·측면 얼굴을 자동 인식. 블러·모자이크·검게 칠하기 전환과 블록 이동/모서리 크기 조절, 화살표·상자·하이라이트를 지원합니다.",
      f5Title: "신분증 합치기 & 대각선 워터마크",
      f5Desc: "신분증 앞뒷면을 고화질 이미지나 1페이지 PDF로 합치고, '본인 확인용', '복사본 무효' 같은 워터마크를 전체에 깔 수 있습니다.",
      capLong: "긴 스크린샷 전체 보기 · 자동 단계 번호",
      capBorder: "6가지 꾸미기 테두리 · 정밀 눈금 슬라이더",
      capCorner: "부드러운 모서리 · 촉감 다이얼 미세 조절",
      capRedact: "오프라인 OCR 자동 가리기 및 수동 모자이크",
      capWatermark: "신분증 앞뒷면 합치기 · 전체 대각선 워터마크",
      c1Title: "원본·글자 회피 분할·PDF",
      c1Desc: "원본 포함 4단계 화질, 투명 PNG, 글자 줄을 피해 조절하는 3:4 / 4:5 분할 저장, 1페이지 PDF 지원.",
      c2Title: "iPad 및 iPhone Duo 최적화",
      c2Desc: "대화면 및 펼친 화면에서 2단 작업 공간으로 자동 전환되어 캔버스와 편집 패널을 나란히 조작합니다.",
      c3Title: "사진 색상 추출 & 흐린 배경",
      c3Desc: "사진의 대표 색상을 자동 추출하거나 원하는 사진을 부드러운 흐림 배경으로 쓸 수 있습니다.",
      c4Title: "주요 언어 완벽 지원",
      c4Desc: "한국어, 일본어, 영어, 스페인어, 중국어 번체·간체를 자연스럽게 지원합니다.",
      privKicker: "ON-DEVICE PRIVACY",
      privTitle: "당신의 사진은 기기 밖으로 나가지 않습니다",
      privDesc: "대화 내역, 영수증, 신분증까지 모든 이어붙이기, OCR 가리기, 워터마크 및 내보내기가 100% 기기 안에서 처리됩니다. 서버 업로드, 계정, 광고, 추적이 전혀 없습니다.",
      privBtn: "개인정보 처리방침 보기 →",
      m1Label: "사진 업로드 0 KB",
      m1Desc: "모든 이미지 처리와 OCR이 기기 내에서만 실행되며 외부 서버로 전송되지 않습니다.",
      m2Label: "광고·추적 없음",
      m2Desc: "순수 시스템 프레임워크만 사용하며 로그인, 광고, 외부 분석 SDK가 없습니다.",
      m3Val: "선택 사진만",
      m3Label: "최소 사진 권한",
      m3Desc: "시스템 선택기에서 고른 사진만 읽고, 저장할 때만 사진 추가 권한을 요청합니다.",
      faqKicker: "SUPPORT & FAQ",
      faqTitle: "자주 묻는 질문 및 지원",
      q1: "사진이 서버에 업로드되나요?",
      a1: "아니요. 이어붙이기, 겹침 제거, OCR 자동 가리기, 워터마크, 내보내기 모두 기기 내에서만 동작합니다.",
      q2: "왜 전체 사진 보관함 접근 권한을 묻지 않나요?",
      a2: "시스템 사진 선택기를 사용해 직접 고른 사진만 처리하며, 결과물을 저장할 때만 추가 권한을 요청합니다.",
      q3: "스크린샷을 순서 없이 골라도 되나요?",
      a3: "세로 모드에서는 같은 크기의 스크린샷 간 겹침을 자동 감지해 중복 부분을 없애고 올바른 순서로 자동 정렬합니다.",
      q4: "원본 화질, SNS 분할, PDF 저장을 지원하나요?",
      a4: "네. 원본 포함 4단계 화질, 투명 PNG, 글자 줄을 피하는 3:4 / 4:5 분할선 조절, 단일 페이지 PDF를 모두 지원합니다.",
      q5: "계정이나 월간 구독이 필요한가요?",
      a5: "필요 없습니다. 기본 이어붙이기는 무료이며, 모든 Pro 꾸미기·OCR·분할·PDF 기능은 무료 미리보기 후 일회성 구매로 평생 잠금 해제할 수 있습니다.",
      contactTitle: "문의하기",
      contactDesc: "사용 중 문제나 기능 제안이 있다면 언제든 이메일로 연락해 주세요.",
      copyBtn: "복사",
      copiedBtn: "복사됨",
      contactNote: "기기 모델과 OS 버전을 함께 적어주시면 더 빠르게 확인할 수 있습니다.",
      rights: "All rights reserved."
    },
    es: {
      docTitle: "Picabo — Unir Capturas Largas · 100% en tu dispositivo",
      navFeatures: "Funciones",
      navPrivacy: "Privacidad",
      navFaq: "Preguntas",
      navPolicy: "Política de privacidad",
      navDownload: "App Store",
      eyebrow: "Editor local para unir capturas largas",
      heroTitle: 'Únelas<br><span class="accent-word">en una.</span>',
      heroDesc: "Une fotos en vertical u horizontal con captura scroll ReplayKit, modo subtítulos, extensión de compartir y portapapeles. Quita solapes al instante, añade 6 marcos, ajustes guardados, sonido táctil, OCR y rostros offline, cortes inteligentes y PDF.",
      heroCta: "Descargar en App Store",
      heroAndroid: "Descargar APK Android",
      heroSecondary: "Explorar funciones",
      meta1: "Sin acceso a tu fototeca",
      meta2: "Sin límite de fotos",
      meta3: "100% en el dispositivo",
      dirV: "Vertical",
      dirH: "Horizontal",
      phaseScatter: "Distintas proporciones",
      phaseAlign: "Alineado y unido sin cortes",
      featKicker: "CORE CAPABILITIES",
      featTitle: "Todo lo que necesitas después de hacer capturas",
      featSub: "Chats, guías paso a paso o documentos por ambas caras, reunidos en un flujo rápido y limpio.",
      f1Title: "Unión sin límites y recorte inteligente",
      f1Desc: "Combina fotos verticales y horizontales con ajuste automático. Detecta zonas superpuestas y barras repetidas, reordena capturas desordenadas y añade números 1, 2, 3.",
      f2Title: "6 marcos decorativos y preajustes",
      f2Desc: "Sello, festón, película, ticket, marco y costura. Todo vive dentro del margen sin recortar tus fotos, con preajustes de un toque.",
      f3Title: "Esquinas suaves de curvatura continua",
      f3Desc: "Curvas suaves estilo icono nativo. Ajusta el radio exterior o redondea cada foto con la rueda táctil.",
      f4Title: "OCR y rostros sin conexión",
      f4Desc: "Detecta DNI, teléfonos, correos y rostros frontales o de perfil localmente. Elige desenfoque gaussiano, mosaico o negro, mueve o redimensiona cada bloque y añade anotaciones.",
      f5Title: "Documentos y marcas de agua diagonales",
      f5Desc: "Une anverso y reverso en una sola imagen o PDF de una página, con marca de agua diagonal y textos rápidos.",
      capLong: "Vista completa de captura larga con números de paso",
      capBorder: "6 estilos de marco decorativo con control preciso",
      capCorner: "Esquinas suaves controladas con rueda táctil",
      capRedact: "Autoocultado OCR offline y mosaico manual",
      capWatermark: "Marca de agua diagonal para documentos e IDs",
      c1Title: "Calidad original, cortes y PDF",
      c1Desc: "4 niveles de calidad, PNG transparente, cortes inteligentes 3:4 / 4:5 que evitan texto (ajustables) y PDF de una página.",
      c2Title: "Listo para iPad y iPhone Duo",
      c2Desc: "En pantallas grandes y formato desplegado pasa a vista dividida con lienzo, mapa rápido y controles lado a lado.",
      c3Title: "Color automático y fondo de foto",
      c3Desc: "Extrae un tono armónico de tu foto, elige colores sólidos o difumina cualquier imagen como fondo.",
      c4Title: "Experiencia multilingüe",
      c4Desc: "Adaptado con naturalidad a español, inglés, japonés, coreano y chino tradicional y simplificado.",
      privKicker: "ON-DEVICE PRIVACY",
      privTitle: "Tus fotos nunca salen de tu teléfono",
      privDesc: "Conversaciones, recibos o documentos personales: cada unión, autoocultado OCR, marca de agua y exportación ocurre 100% en tu dispositivo. Sin cuentas, sin anuncios y sin rastreo.",
      privBtn: "Leer política de privacidad →",
      m1Label: "Cero subidas",
      m1Desc: "Todo el procesamiento y OCR ocurren en local; ninguna foto ni edición se envía a servidores.",
      m2Label: "Sin anuncios ni rastreo",
      m2Desc: "Construido solo con frameworks nativos del sistema, sin cuentas ni SDKs de terceros.",
      m3Val: "Solo elegidas",
      m3Label: "Acceso mínimo a Fotos",
      m3Desc: "Usa el selector del sistema para leer solo las fotos que eliges y solo pide permiso de guardado.",
      faqKicker: "SUPPORT & FAQ",
      faqTitle: "Preguntas frecuentes y soporte",
      q1: "¿Se suben mis imágenes a algún servidor?",
      a1: "No. Todas las uniones, recortes, OCR offline, marcas de agua y exportaciones ocurren exclusivamente en tu dispositivo.",
      q2: "¿Por qué solo pide permiso para añadir a Fotos?",
      a2: "El selector del sistema entrega únicamente las fotos que marcas; Picabo nunca accede al resto de tu fototeca.",
      q3: "¿Qué pasa si elijo capturas desordenadas?",
      a3: "En modo vertical, Picabo detecta los solapes entre capturas del mismo tamaño, elimina barras repetidas y restablece el orden correcto con opción de deshacer.",
      q4: "¿Puedo exportar en calidad original, cortes de carrusel o PDF?",
      a4: "Sí. Exporta en JPEG/PNG de alta calidad, divide imágenes largas en 3:4 o 4:5 evitando líneas de texto con ajuste manual, o genera un PDF de una página.",
      q5: "¿Requiere cuenta o suscripción mensual?",
      a5: "No. Sin cuentas, anuncios ni suscripciones. La unión básica es gratis; puedes probar todas las funciones Pro en vivo y desbloquearlas para siempre con un pago único.",
      contactTitle: "Contacto y soporte",
      contactDesc: "¿Tienes dudas, errores o ideas de mejora? Escribe directamente al desarrollador por correo.",
      copyBtn: "Copiar",
      copiedBtn: "Copiado",
      contactNote: "Indicar tu modelo de dispositivo y versión del sistema ayuda a resolverlo más rápido.",
      rights: "Todos los derechos reservados."
    }
  };

  function detectInitialLang() {
    const saved = (() => { try { return localStorage.getItem("picabo.lang"); } catch (_) { return null; } })();
    if (saved && I18N[saved]) return saved;
    const nav = (navigator.language || "zh-Hans").toLowerCase();
    if (nav.startsWith("zh-hant") || nav.includes("tw") || nav.includes("hk") || nav.includes("mo")) return "zh-Hant";
    if (nav.startsWith("zh")) return "zh-Hans";
    if (nav.startsWith("ja")) return "ja";
    if (nav.startsWith("ko")) return "ko";
    if (nav.startsWith("es")) return "es";
    return "en";
  }

  let lang = detectInitialLang();
  let currentShot = "long";
  const shotCaptionKey = {
    long: "capLong",
    border: "capBorder",
    corner: "capCorner",
    redact: "capRedact",
    watermark: "capWatermark"
  };

  function applyLang(nextLang) {
    if (!I18N[nextLang]) return;
    lang = nextLang;
    try { localStorage.setItem("picabo.lang", lang); } catch (_) {}
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.title = dict.docTitle;
    const sel = document.getElementById("langSelect");
    if (sel && sel.value !== lang) sel.value = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const k = el.getAttribute("data-i18n-html");
      if (dict[k]) el.innerHTML = dict[k];
    });
    const capEl = document.getElementById("shotCaption");
    if (capEl && shotCaptionKey[currentShot]) {
      capEl.textContent = dict[shotCaptionKey[currentShot]];
    }
  }

  const langSelect = document.getElementById("langSelect");
  if (langSelect) {
    langSelect.addEventListener("change", (e) => applyLang(e.target.value));
  }
  applyLang(lang);

  // Feature screenshot switcher
  const featureItems = document.querySelectorAll(".feature-item");
  const shotImgs = document.querySelectorAll("[data-shot-img]");
  const shotCaption = document.getElementById("shotCaption");

  featureItems.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-shot");
      currentShot = key;
      featureItems.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      shotImgs.forEach((img) => {
        img.classList.toggle("active", img.getAttribute("data-shot-img") === key);
      });
      if (shotCaption && shotCaptionKey[key]) {
        shotCaption.textContent = I18N[lang][shotCaptionKey[key]];
      }
    });
  });

  // Copy email button
  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("bloodkilory@gmail.com");
        copyBtn.textContent = I18N[lang].copiedBtn;
        setTimeout(() => {
          copyBtn.textContent = I18N[lang].copyBtn;
        }, 1800);
      } catch (_) {
        window.location.href = "mailto:bloodkilory@gmail.com";
      }
    });
  }

  // Faithful HomeView.swift StitchIllustration animation on Canvas
  const canvas = document.getElementById("stitchCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const phaseText = document.getElementById("phaseText");
  const stageModeLabel = document.getElementById("stageModeLabel");
  let direction = "vertical";

  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      direction = btn.getAttribute("data-dir");
      document.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
      if (stageModeLabel) {
        stageModeLabel.textContent = direction === "vertical" ? "VERTICAL · AUTO ALIGN" : "HORIZONTAL · AUTO ALIGN";
      }
    });
  });

  const cards = [
    { w: 0.62, ratio: 0.62, dx: -0.16, rot: -7, a: "#D6FF3F", b: "#3FE0A0" },
    { w: 0.94, ratio: 0.46, dx: 0.10, rot: 4, a: "#7A5CFF", b: "#2FD3FF" },
    { w: 0.74, ratio: 0.78, dx: -0.06, rot: -3, a: "#FF8A5C", b: "#FF5C9A" }
  ];

  function ease(x) {
    const c = Math.min(1, Math.max(0, x));
    return c * c * c * (c * (c * 6 - 15) + 10);
  }

  function phaseAt(tSec) {
    const s = tSec % 4.2;
    if (s < 0.7) return 0;
    if (s < 1.9) return ease((s - 0.7) / 1.2);
    if (s < 3.3) return 1;
    return 1 - ease((s - 3.3) / 0.9);
  }

  function mix(a, b, p) {
    return a + (b - a) * p;
  }

  function roundedRectPath(ctx, x, y, w, h, rTL, rTR, rBR, rBL) {
    ctx.beginPath();
    ctx.moveTo(x + rTL, y);
    ctx.lineTo(x + w - rTR, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rTR);
    ctx.lineTo(x + w, y + h - rBR);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rBR, y + h);
    ctx.lineTo(x + rBL, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rBL);
    ctx.lineTo(x, y + rTL);
    ctx.quadraticCurveTo(x, y, x + rTL, y);
    ctx.closePath();
  }

  function drawFrame(nowMs) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const cw = Math.max(1, Math.round(rect.width * dpr));
    const ch = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    const W = rect.width;
    const H = rect.height;
    ctx.clearRect(0, 0, W, H);

    ctx.strokeStyle = "rgba(255,255,255,0.035)";
    ctx.lineWidth = 1;
    const step = 32;
    for (let x = step; x < W; x += step) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = step; y < H; y += step) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const p = reduced ? 1 : phaseAt(nowMs / 1000);

    if (phaseText) {
      phaseText.textContent = p > 0.55 ? I18N[lang].phaseAlign : I18N[lang].phaseScatter;
    }

    if (direction === "vertical") {
      const ratios = cards.reduce((acc, c) => acc + c.ratio, 0);
      const full = Math.min(W * 0.54, (H * 0.86) / ratios);
      const gap = full * 0.11;
      const heights = cards.map((c) => mix(full * c.w * c.ratio, full * c.ratio, p));
      const total = heights.reduce((a, b) => a + b, 0) + mix(gap, 0, p) * (cards.length - 1);
      let y = (H - total) / 2;
      const outer = full * 0.08;
      const loose = mix(outer, 0, p);

      cards.forEach((c, i) => {
        const w = mix(full * c.w, full, p);
        const h = heights[i];
        const x = (W - w) / 2 + mix(c.dx * full, 0, p);
        const first = i === 0;
        const last = i === cards.length - 1;
        const rTop = first ? outer : loose;
        const rBot = last ? outer : loose;

        ctx.save();
        ctx.translate(x + w / 2, y + h / 2);
        ctx.rotate((mix(c.rot, 0, p) * Math.PI) / 180);

        roundedRectPath(ctx, -w / 2, -h / 2, w, h, rTop, rTop, rBot, rBot);
        const grad = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
        grad.addColorStop(0, c.a);
        grad.addColorStop(1, c.b);
        ctx.fillStyle = grad;
        ctx.fill();

        const gloss = ctx.createLinearGradient(0, -h / 2, 0, -h / 2 + h * 0.65);
        gloss.addColorStop(0, "rgba(255,255,255,0.22)");
        gloss.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = gloss;
        ctx.fill();

        ctx.restore();
        y += h + mix(gap, 0, p);
      });
    } else {
      const widthsNorm = cards.map((c) => 1 / (c.ratio + 0.35));
      const sumW = widthsNorm.reduce((a, b) => a + b, 0);
      const fullH = Math.min(H * 0.44, (W * 0.84) / sumW);
      const gap = fullH * 0.12;
      const widths = cards.map((c, i) => mix(fullH * c.w * widthsNorm[i], fullH * widthsNorm[i], p));
      const total = widths.reduce((a, b) => a + b, 0) + mix(gap, 0, p) * (cards.length - 1);
      let x = (W - total) / 2;
      const outer = fullH * 0.1;
      const loose = mix(outer, 0, p);

      cards.forEach((c, i) => {
        const w = widths[i];
        const h = mix(fullH * c.w, fullH, p);
        const y = (H - h) / 2 + mix(c.dx * fullH * 1.1, 0, p);
        const first = i === 0;
        const last = i === cards.length - 1;
        const rL = first ? outer : loose;
        const rR = last ? outer : loose;

        ctx.save();
        ctx.translate(x + w / 2, y + h / 2);
        ctx.rotate((mix(c.rot, 0, p) * Math.PI) / 180);

        roundedRectPath(ctx, -w / 2, -h / 2, w, h, rL, rR, rR, rL);
        const grad = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
        grad.addColorStop(0, c.a);
        grad.addColorStop(1, c.b);
        ctx.fillStyle = grad;
        ctx.fill();

        const gloss = ctx.createLinearGradient(0, -h / 2, 0, -h / 2 + h * 0.65);
        gloss.addColorStop(0, "rgba(255,255,255,0.22)");
        gloss.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = gloss;
        ctx.fill();

        ctx.restore();
        x += w + mix(gap, 0, p);
      });
    }

    ctx.restore();
    if (!reduced) requestAnimationFrame(drawFrame);
  }

  requestAnimationFrame(drawFrame);
})();
