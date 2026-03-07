// 等待 HTML 文件完全解析完畢後才執行
document.addEventListener('DOMContentLoaded', function() {
    
    // 檢查頁面上是否有這個元素，避免在別的頁面報錯
    const timelineEl = document.querySelector('.history-timeline');
    
    if (timelineEl) {
        // 初始化 Timeline 輪播
        const historySwiper = new Swiper('.history-timeline', {
            // 橫向滑動
            direction: 'horizontal',

            // 一次顯示幾張卡片 (可依據斷點調整)
            slidesPerView: 'auto',
            spaceBetween: 0,

            // 手機版左右留白
            slidesOffsetBefore: 20,
            slidesOffsetAfter: 20,

            // 啟用滑鼠滾輪控制，到底時釋放給頁面繼續滾
            mousewheel: {
                releaseOnEdges: true,
            },

            // ★ 關鍵：連動下方的捲動條
            scrollbar: {
                el: '.history-timeline__scrollbar',
                draggable: true, // 允許使用者直接拖曳紅色 bar
                hide: false,     // 不要自動隱藏
            },

            // 桌面版加大左右留白
            breakpoints: {
                992: {
                    slidesOffsetBefore: 60,
                    slidesOffsetAfter: 60,
                }
            }
        });
    }

    /* =========================================
       Cert Slider — 證書輪播 (手機版)
       ========================================= */
    const certTrack = document.getElementById('certTrack');
    const certDotsContainer = document.querySelector('.cert-dots');

    if (certTrack && certDotsContainer) {
        const certDots = certDotsContainer.querySelectorAll('.dot-drop');

        // 點擊 dot 跳轉
        certDots.forEach(dot => {
            dot.addEventListener('click', () => {
                const index = parseInt(dot.dataset.index);
                const scrollTarget = certTrack.clientWidth * index;
                certTrack.scrollTo({ left: scrollTarget, behavior: 'smooth' });
            });
        });

        // 滑動時更新 active dot
        const updateCertDots = () => {
            let pageIndex = Math.round(certTrack.scrollLeft / certTrack.clientWidth);
            if (pageIndex >= certDots.length) pageIndex = certDots.length - 1;
            if (pageIndex < 0) pageIndex = 0;

            certDots.forEach((d, i) => {
                d.classList.toggle('active', i === pageIndex);
            });
        };

        certTrack.addEventListener('scroll', updateCertDots);
    }
});