// 等待 DOM 載入完成後再執行
document.addEventListener('DOMContentLoaded', () => {
    
    /* =========================================
       1. 產品圖片畫廊 (Image Gallery) 切換
       ========================================= */
    const mainImage = document.querySelector('.main-image img');
    const thumbnails = document.querySelectorAll('.thumbnail-list img');
    const prevArrow = document.querySelector('.prev-arrow');
    const nextArrow = document.querySelector('.next-arrow');
    let currentThumbIndex = 0;

    if (mainImage && thumbnails.length > 0) {

        // 切換到指定索引的縮圖
        function goToThumb(index) {
            // 循環邏輯：超出範圍時繞回
            if (index < 0) index = thumbnails.length - 1;
            if (index >= thumbnails.length) index = 0;

            currentThumbIndex = index;

            // 移除所有縮圖 active，替目標加上
            thumbnails.forEach(t => t.classList.remove('active'));
            thumbnails[currentThumbIndex].classList.add('active');

            // 優先使用 data-full 大圖路徑，若沒設定則 fallback 到縮圖 src
            const fullSrc = thumbnails[currentThumbIndex].dataset.full || thumbnails[currentThumbIndex].src;
            mainImage.src = fullSrc;
            // 同步更新 srcset，讓 retina 螢幕也能換圖
            const src2x = fullSrc.replace(/(\.\w+)$/, '@2x$1');
            mainImage.srcset = src2x + ' 2x';
        }

        // 縮圖點擊
        thumbnails.forEach((thumb, idx) => {
            thumb.addEventListener('click', function() {
                goToThumb(idx);
            });
        });

        // 左右箭頭點擊
        if (prevArrow) {
            prevArrow.addEventListener('click', function() {
                goToThumb(currentThumbIndex - 1);
            });
        }
        if (nextArrow) {
            nextArrow.addEventListener('click', function() {
                goToThumb(currentThumbIndex + 1);
            });
        }

        // 規格按鈕 → 跳到對應縮圖
        const variantBtns = document.querySelectorAll('.variant-btn');
        variantBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                variantBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                const thumbIndex = parseInt(this.dataset.thumbIndex);
                if (!isNaN(thumbIndex)) goToThumb(thumbIndex);
            });
        });

    }

    /* =========================================
       1.5 主圖 Lightbox 放大
       ========================================= */
    const lightbox = document.getElementById('productLightbox');
    const lightboxImg = lightbox ? lightbox.querySelector('.lightbox__img') : null;
    const lightboxClose = lightbox ? lightbox.querySelector('.lightbox__close') : null;
    const lightboxPrev = lightbox ? lightbox.querySelector('.lightbox__prev') : null;
    const lightboxNext = lightbox ? lightbox.querySelector('.lightbox__next') : null;
    const mainImageWrap = document.querySelector('.main-image');

    if (lightbox && mainImageWrap && mainImage) {

        // 更新 lightbox 圖片（含 @2x 優先 + fallback）
        function updateLightboxImg() {
            const src2x = mainImage.src.replace(/(\.\w+)$/, '@2x$1');
            lightboxImg.onerror = function () {
                this.onerror = null;
                this.src = mainImage.src;
            };
            lightboxImg.src = src2x;
            lightboxImg.alt = mainImage.alt;
        }

        // 點擊主圖 → 開啟 lightbox
        mainImageWrap.addEventListener('click', function () {
            updateLightboxImg();
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        // 左右切換
        function lightboxGo(dir) {
            goToThumb(currentThumbIndex + dir);
            updateLightboxImg();
        }

        lightboxPrev.addEventListener('click', function (e) {
            e.stopPropagation();
            lightboxGo(-1);
        });
        lightboxNext.addEventListener('click', function (e) {
            e.stopPropagation();
            lightboxGo(1);
        });

        // 關閉 lightbox
        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }

        lightboxClose.addEventListener('click', closeLightbox);

        // 點背景關閉（不點到圖片與箭頭）
        lightbox.addEventListener('click', function (e) {
            if (e.target === lightbox) closeLightbox();
        });

        // 鍵盤操作
        document.addEventListener('keydown', function (e) {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                lightboxGo(-1);
            }
            if (e.key === 'ArrowRight') {
                e.preventDefault();
                lightboxGo(1);
            }
        });
    }

    /* =========================================
       2. 產品規格按鈕 (Variants) 狀態切換
       ========================================= */
    const variantBtns = document.querySelectorAll('.variant-btn');
    
    if (variantBtns.length > 0) {
        variantBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // 移除所有規格按鈕的 active 狀態
                variantBtns.forEach(b => b.classList.remove('active'));
                
                // 替當前點擊的按鈕加上 active 狀態
                this.classList.add('active');
            });
        });
    }

    /* =========================================
       3. 加入購物車按鈕互動 (示意示範)
       ========================================= */
    const addToCartBtn = document.querySelector('.btn-add-to-cart');
    
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            // 抓取目前處於 active 狀態的規格文字
            const activeVariant = document.querySelector('.variant-btn.active');
            const variantText = activeVariant ? activeVariant.textContent : '一般色';
            
            // 這裡可以串接您後續的購物車 API 或彈出視窗
            alert(`已將「學齡前專用特大蠟筆12色 (${variantText})」加入線上購物車！\n金額：NT$250`);
        });
    }

});