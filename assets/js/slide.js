/* =========================================
   slide.js - 彩虹溜滑梯頁互動（Swiper）
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {

    /* -----------------------------------------
       0. Hero 背景影片 — 手機載直式、桌機載橫式
          使用者設定「減少動態」時只顯示 poster
       ----------------------------------------- */
    const heroVideo = document.querySelector('.slide-hero__bg');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (heroVideo && !reduceMotion) {
        const mqHeroDesktop = window.matchMedia('(min-width: 768px)');

        const loadHeroVideo = () => {
            const src = mqHeroDesktop.matches
                ? heroVideo.dataset.srcDesktop
                : heroVideo.dataset.srcMobile;
            if (heroVideo.getAttribute('src') === src) return;
            heroVideo.src = src;
            heroVideo.play().catch(() => {});
        };

        loadHeroVideo();
        mqHeroDesktop.addEventListener('change', loadHeroVideo);
    }

    /* -----------------------------------------
       1. Feature 圖片輪播 — 只在桌機 (992px+) 啟用
          手機版為 1 大 2 小靜態排列
       ----------------------------------------- */
    const featureEl = document.querySelector('.slide-feature__swiper');

    if (featureEl) {
        const mqDesktop = window.matchMedia('(min-width: 992px)');
        let featureSwiper = null;

        const toggleFeatureSwiper = () => {
            if (mqDesktop.matches && !featureSwiper) {
                featureSwiper = new Swiper(featureEl, {
                    loop: true,
                    speed: 600,
                    autoplay: { delay: 4000, disableOnInteraction: false },
                    pagination: {
                        el: '.slide-feature__dots',
                        clickable: true,
                        bulletClass: 'dot-drop',
                        bulletActiveClass: 'active',
                    },
                });
            } else if (!mqDesktop.matches && featureSwiper) {
                featureSwiper.destroy(true, true);
                featureSwiper = null;
            }
        };

        toggleFeatureSwiper();
        mqDesktop.addEventListener('change', toggleFeatureSwiper);
    }

    /* -----------------------------------------
       2. Live 手機影片輪播 — 只在手機 (< 992px) 啟用
          桌機版為三支並排
       ----------------------------------------- */
    const liveEl = document.querySelector('.slide-live__swiper');

    if (liveEl) {
        const mqMobile = window.matchMedia('(max-width: 991.98px)');
        let liveSwiper = null;

        const toggleLiveSwiper = () => {
            if (mqMobile.matches && !liveSwiper) {
                liveSwiper = new Swiper(liveEl, {
                    slidesPerView: 'auto',
                    centeredSlides: true,
                    spaceBetween: 18,
                    initialSlide: 1,
                    speed: 500,
                    navigation: {
                        prevEl: '.slide-live__arrow--prev',
                        nextEl: '.slide-live__arrow--next',
                    },
                    on: {
                        // 換頁：其他支停止並回到開頭，中間那支自動播
                        slideChange: () => playActiveLive(),
                    },
                });
                playActiveLive();
            } else if (!mqMobile.matches && liveSwiper) {
                liveSwiper.destroy(true, true);
                liveSwiper = null;
                stopAllLive();
            }
        };

        // 區塊是否在畫面內（不在畫面內就不播，省流量 / 電）
        let liveInView = false;

        const stopAllLive = () => {
            liveEl.querySelectorAll('.slide-live__video').forEach((video) => {
                video.pause();
                video.currentTime = 0;
            });
        };

        const playActiveLive = () => {
            if (!liveSwiper) return;
            const activeVideo = liveSwiper.slides[liveSwiper.activeIndex]
                ?.querySelector('.slide-live__video[src]');

            liveEl.querySelectorAll('.slide-live__video').forEach((video) => {
                if (video !== activeVideo) {
                    video.pause();
                    video.currentTime = 0;
                }
            });

            if (activeVideo && liveInView) activeVideo.play().catch(() => {});
        };

        // 滑進畫面才自動播，滑出畫面暫停
        new IntersectionObserver((entries) => {
            liveInView = entries[0].isIntersecting;
            if (liveInView) {
                playActiveLive();
            } else {
                liveEl.querySelectorAll('.slide-live__video').forEach((video) => video.pause());
            }
        }, { threshold: 0.5 }).observe(liveEl);

        toggleLiveSwiper();
        mqMobile.addEventListener('change', toggleLiveSwiper);
    }

    /* -----------------------------------------
       3. Live 影片 — 滑鼠移上去才播放，移開暫停
          觸控裝置沒有 hover：點一下播放 / 再點暫停
       ----------------------------------------- */
    const liveVideos = document.querySelectorAll('.slide-live__video[src]');
    const canHover = window.matchMedia('(hover: hover)').matches;

    liveVideos.forEach((video) => {
        const phone = video.closest('.slide-live__phone');
        if (!phone) return;

        // 播放中隱藏中間的播放鈕
        video.addEventListener('play', () => phone.classList.add('is-playing'));
        video.addEventListener('pause', () => phone.classList.remove('is-playing'));

        if (canHover) {
            phone.addEventListener('mouseenter', () => { video.play().catch(() => {}); });
            phone.addEventListener('mouseleave', () => { video.pause(); });
        } else {
            phone.addEventListener('click', () => {
                if (video.paused) {
                    video.play().catch(() => {});
                } else {
                    video.pause();
                }
            });
        }
    });

});
