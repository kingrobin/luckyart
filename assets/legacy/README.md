# Legacy Assets 隔離區

這個資料夾收納**過渡期沿用**的舊站資產（Bootstrap 4、jQuery、Slick 等）。
新站頁面**禁止引用**此資料夾的任何檔案 — 一旦混用，未來就無法整套刪除。

> 📌 對應計畫：`~/.claude/plans/footer-header-header-foloter-shimmering-gizmo.md`
> 📌 原始檔案來源：`legacy.luckyart/`

---

## 使用追蹤表

每搬入一個舊頁，請在此登錄它依賴的資產。改版完一頁時，回頭看是否有「孤兒資產」可刪。

| 頁面 | CSS | JS | 圖片資料夾 |
|---|---|---|---|
| `booking.html` | bootstrap.css, custom.css, booking.css | jquery, bootstrap.bundle, slick, custom.js | `img/ui/`, `img/page/booking/`, `img/og-image.jpg` |
| `guide.html` | bootstrap.css, custom.css, guide.css | jquery, bootstrap.bundle, slick, custom.js, gmap-base.js, gmap-data.js | `img/ui/`, `img/page/guide/`, `img/og-image.jpg` |
| `guide_en.html` | bootstrap.css, custom.css, guide.css | jquery, bootstrap.bundle, slick, custom.js, gmap-base.js, gmap-data.js | `img/ui/`, `img/page/guide/`, `img/og-image.jpg` |
| `course.html` | bootstrap.css, custom.css, course.css | jquery, bootstrap.bundle, slick, custom.js | `img/ui/`, `img/page/course/`, `img/og-image.jpg` |
| `castle.html` | bootstrap.css, custom.css, castle.css | jquery, bootstrap.bundle, slick, custom.js | `img/ui/`, `img/page/castle/`, `img/og-image.jpg` |
| `castle_en.html` | bootstrap.css, custom.css, castle.css | jquery, bootstrap.bundle, slick, custom.js | `img/ui/`, `img/page/castle/`, `img/og-image.jpg` |
| `slide.html` | bootstrap.css, custom.css, slide.css | jquery, bootstrap.bundle, slick, custom.js | `img/ui/`, `img/page/slide/`, `img/og-image.jpg` |
| `slide_en.html` | bootstrap.css, custom.css, slide.css | jquery, bootstrap.bundle, slick, custom.js | `img/ui/`, `img/page/slide/`, `img/og-image.jpg` |

---

## 已知改造（與舊站差異）

- `js/custom.js` — 移除 `$.scrollUp(...)` 與 input blur/focus 對 `#scrollUp` 的處理（go-top 改用新站 `#goTopBtn`）。
- `css/custom.css` — `body { ... }` 範圍化為 `body.legacy-page { ... }`；末尾追加 `.legacy-page #main { margin-top: 0 }` 取消舊站對新 fixed header 的負 margin 重疊。
- **未複製**：`jquery.pushy.min.js`、`jquery.scrollUp.min.js`、`function/module.js`、`module/mobile-menu.html`、`module/footer.html` — 這些功能由新站 `global.js` + `components/header.inc` + `components/footer.inc` 提供。

---

## 新增舊頁的 SOP（給未來的自己 / Claude）

1. 從 `legacy.luckyart/` 複製對應 HTML 到 `v3.luckyart/` root。
2. 補齊頁面專屬的 CSS（如 `castle.css`）到 `assets/legacy/css/`。
3. 補齊頁面用到的圖片資料夾（如 `img/page/castle/`）到 `assets/legacy/img/page/`。
4. 改造 HTML：
   - `<head>`：替換為新站 fonts + core.css + global.js + 改寫 legacy 路徑為 `assets/legacy/...`
   - `<body>`：加 `class="legacy-page page-XXX"`；移除舊 `#header`、`#module-mobile-menu`、`.pushy`、`.site-overlay`、`#module-footer`、舊 `#footer`
   - 加 `<div id="inject-header"></div>` 與 `<div id="inject-footer"></div>`
   - 移除 `.push` class（Pushy 已不用）
   - JS 區塊：移除 `jquery.pushy.min.js`、`jquery.scrollUp.min.js`、`function/module.js`；保留 jQuery / bootstrap.bundle / slick / custom.js（路徑改 legacy）
5. 在本表登錄使用的資產。
6. 若 header.inc 內該頁的選單連結還是 `href="#"`，順手補上。
