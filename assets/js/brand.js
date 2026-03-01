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
            
            // 啟用滑鼠滾輪控制 (選用，讓電腦版更順)
            mousewheel: true,
        
            // ★ 關鍵：連動下方的捲動條
            scrollbar: {
                el: '.history-timeline__scrollbar',
                draggable: true, // 允許使用者直接拖曳紅色 bar
                hide: false,     // 不要自動隱藏
            },
        });
    }
});