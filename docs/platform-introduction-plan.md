# YSOP 與 YSOS 官網介紹改版計畫

供 Cursor Agent 在現有 Nuxt 官網實作。產品介紹的第一個決定是選場域。管理大樓或社區的客戶進入 **YSOP 中央管理平台**，管理施工現場的客戶進入 **YSOS 工地管理平台**。**YSCP（YSCentral Professional）** 以「整合能力」介紹遠岫科技可規劃的項目，放在產品選擇下方。

## 一、首頁先讓客戶選平台

在 `components/Home/Intro.vue` 調整順序為 `HomePlatformCards` → `YscpIntro` → `HomeInteractivePreview`。平台選擇出現在首頁介紹區開頭，沿用 `#platforms-article`、`#yscp-article`、`#home-interactive` 和 `#intro-section`，並將外層區塊的 `aria-labelledby` 指向調整後的主標。首頁品牌首圖與品牌故事沿用 `pages/index.vue` 現有安排。

修改 `components/Home/PlatformCards.vue`、`components/products/platform/PlatformEntrySection.vue`、`PlatformEntryCard.vue` 與 `composables/usePlatformList.js`。`pages/products/index.vue` 也使用 `PlatformEntrySection` 的深色版，實作時一起檢查顯示。以 `useLocalePath` 產生兩個產品連結。

**主標**　大樓營運與施工現場，選擇適合的管理平台

**導語**　依你的管理場域，看看日常要查的人員、設備與現場資訊，可以在哪裡找到。

| 場域與產品 | 卡片文案 | 按鈕與連結 |
| --- | --- | --- |
| 大樓與社區 · YSOP 中央管理平台 | 給物業、總務與保全團隊。查詢人車進出，掌握已接入的水電設備狀態與安全告警。 | 看大樓管理情境 → `/products/ysop` |
| 施工現場 · YSOS 工地管理平台 | 給工務與工地管理團隊。確認在場人數，查看人車進出、工地環境與監控影像。 | 看工地管理情境 → `/products/ysos` |

桌機並排兩張等權重卡片，手機依序堆疊。各用一個 `NuxtLink` 包住整張卡，提供清楚的鍵盤焦點。卡片先顯示場域和任務，再搭配真實截圖中可辨認的區域。YSOP 用藍色，YSOS 用綠色，場域文字也要能辨別。圖片在手機上可讀，完整畫面可到產品頁查看。以簡潔底色和系統截圖建立層次，移除原 YSCP 三個裝飾圓與四枚形容詞標籤。

## 二、兩個產品頁用實際工作情境開場

沿用 `pages/products/ysop.vue`、`pages/products/ysos.vue` 與共用的 `components/products/platform/PlatformProductPage.vue`。在產品首圖下先放一個有截圖的工作情境，再接既有模組與規格內容。從 `data/platformProducts.js` 設定圖片和模組引用，文案放進 `i18n/locales/{zh,en}/platform.json`。既有模組導航、產品切換、正式平台入口和 `usePageSeo` 照常可用。

| 內容 | YSOP | YSOS |
| --- | --- | --- |
| 首圖主標 | 值班時，掌握大樓的人車、設備與告警 | 進場、巡查到收工，掌握工地現況 |
| 首圖導語 | 將人車進出、水電設備狀態與安全告警集中呈現，讓物業團隊在巡查、接獲通報或交班時查得到資料。 | 集中查看在場人數、人車進出、環境監測與監控影像，讓工務團隊從同一平台確認現場狀況。 |
| 情境主標 | 值班時，哪個設備需要確認？ | 收工前，還有多少人在場？ |
| 實際畫面 | 從 `public/YSOP/ysop_fire.png` 或 `public/YSOP/ysop_drainage.png` 檢查可辨讀的畫面。若有可公開的告警紀錄截圖，用它標示畫面可見的欄位。若現有畫面只看得到設備狀態，將情境調整為「巡查時，在哪裡確認排水設備狀態？」並搭配排水畫面。 | 用 `public/YSOS/ysos_home.png` 標出進場、出場、在場人數與右側紀錄。可搭配 `public/YSOS/ysos_people.png` 說明進出紀錄。截圖中的數字屬於畫面示例。 |
| 後續任務 | 查詢人車進出、查看水電設備狀態、確認安全告警。沿用既有門禁、水電、安全與營運模組。 | 確認在場人數、查閱人車紀錄、查看環境數值與現場影像。沿用既有人流、車輛、環境與影像模組。 |
| 主要行動 | 預約 YSOP 展示 | 預約 YSOS 展示 |

情境採用兩到三個短步驟，例如 YSOS 的「先看在場人數 → 要核對進出情況時，再查紀錄」。截圖標註在手機可改為圖片下方的對照說明，關鍵資訊需有文字。圖片資產先確認公開用途，必要時裁切或遮蔽可辨識的個資。能力文案以既有產品資料和畫面為準，品牌相容性、授權、介接範圍與導入時程等細節須有正式資料才刊出。

產品頁頁尾放展示按鈕，沿用 `pages/contact.vue` 的 `interest` 預填，用 `useLocalePath` 產生 `/contact?interest=YSOP` 或 `/contact?interest=YSOS`。聯絡頁已依產品設定需求類別，主旨空白時會填入產品名稱。另可在頁尾放「返回平台選擇」，連回首頁 `#platforms-article`，便於重新選擇。

## 三、YSCP 介紹公司的整合項目

以 `components/Home/YscpIntro.vue` 和既有 `#yscp-article` 作為落點。產品卡下提供一個文字入口「查看遠岫科技的整合能力」。第一版在首頁完成介紹，沿用現有互動中心做項目的延伸閱讀。

**主標**　遠岫科技的整合能力

**名稱**　YSCentral Professional（YSCP）

**導語**　從出入口到監控中心，依現場設備與管理需求，規劃適合的整合項目。

| 分組 | 可刊登項目與用途 | 既有延伸入口 |
| --- | --- | --- |
| 影像與監控 | CCTV 影像監控、智慧分析。說明在巡查或收到通報時，管理人員要查看哪些畫面或資訊。 | `/interactive/cctv` |
| 門禁與人車管理 | 人臉門禁、車牌與停車、智慧訪客、可視對講、考勤管理。說明如何盤點出入口與通行紀錄。 | `/interactive/access`、`/interactive/parking`、`/interactive/visitor`、`/interactive/intercom` |
| 設備與告警 | 設備狀態、環境監測、警報。說明有哪些數值或設備狀態需要集中查看。 | 可連到對應平台的既有模組 |
| 管理與資訊呈現 | 中央管理平台、數位看板。說明管理端需要匯整哪些資料，以及現場需要呈現哪些資訊。 | `/interactive/platform` |

盤點 `data/home/introHexes.js`、`i18n/locales/{zh,en}/home.json` 的 `home.intro.services` 與 `public/YSCP/`。可沿用既有素材及對應模組連結。每組用一句實際用途和少量可掃讀的項目，四組之後提供「回到平台選擇」。互動中心入口維持次要層級，保留 `components/Home/InteractivePreview.vue` 現有互動。

## 四、實作順序與驗收

1. 更新首頁區塊順序、兩張平台入口卡及中英文案。確認首頁淺色與產品總覽深色兩種使用方式。
2. 改兩個產品頁的主標、情境圖說與展示入口。共用版型沿用同一套結構，依產品替換文案、圖片與連結。
3. 改寫 YSCP 區塊，補上整合項目與可用延伸連結。使用 `useLocalePath` 保留中英文語系。
4. 執行 `npm run test:interactive` 和 `npm run build`。用瀏覽器核對 `/`、`/products`、`/products/ysop`、`/products/ysos` 及其 `/en` 對應頁，並確認兩種詢問表單的需求類別與主旨預填。測試至表單畫面即可。

- [ ] 首頁介紹區一開始只有兩個同等主要的產品選擇，客戶從卡片就能判斷哪套適合自己的場域。
- [ ] 每個產品頁在功能清單之前展示一個可從真實畫面理解的工作情境。
- [ ] YSCP 清楚列出公司的整合項目，放在兩套產品選擇下方，並可返回產品選擇。
- [ ] 桌機與手機的文字、截圖及按鈕可讀，鍵盤可操作，兩種產品卡樣式都正確。
- [ ] 中英文沒有遺漏字串或破圖，平台連結、首頁錨點、互動入口與聯絡預填可用。

完工回報請附變更檔案、驗證結果與需要業務確認的功能文案或素材。如需確認設備型號，把該項目留在回報即可，先完成有資料支持的頁面內容。
