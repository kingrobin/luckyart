/* =========================================
   slide-gsap.js - 彩虹溜滑梯頁 GSAP 動畫
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
    // 使用者設定「減少動態」時不播任何動畫
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);

    // Helper：快速產生 scrollTrigger 設定
    const st = (trigger, start = 'top 85%') => ({ trigger, start, once: true });

    /* -----------------------------------------
       1. Hero — Logo 彈入、標題 & 描述淡入
       ----------------------------------------- */
    gsap.from('.slide-hero__logo', {
        opacity: 0,
        y: 20,
        scale: 0.85,
        duration: 0.6,
        ease: 'back.out(1.4)',
        clearProps: 'all'
    });
    gsap.from('.slide-hero__title-line', {
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.12,
        delay: 0.2,
        ease: 'power2.out',
        clearProps: 'all'
    });
    gsap.from('.slide-hero__desc', {
        opacity: 0,
        y: 15,
        duration: 0.4,
        delay: 0.45,
        ease: 'power2.out',
        clearProps: 'all'
    });

    /* -----------------------------------------
       1b. Hero — 數據彈入 + 數字跑動
       ----------------------------------------- */
    const stats = gsap.utils.toArray('.slide-hero__stat');
    gsap.from(stats, {
        opacity: 0,
        y: 30,
        scale: 0.8,
        duration: 0.5,
        stagger: 0.12,
        delay: 0.6,
        ease: 'back.out(1.4)',
        clearProps: 'all'
    });

    // 等 Bowlby One 字型載入後再量寬度（數據此時仍是透明，看不到最終數字）
    document.fonts.ready.then(() => {
        gsap.utils.toArray('.slide-hero__stat-num').forEach((num, i) => {
            const target = parseInt(num.textContent, 10);
            if (Number.isNaN(target)) return;

            // 鎖住最終寬度，避免 9 → 10 位數變化造成單位跳動
            num.style.display = 'inline-block';
            num.style.minWidth = `${num.offsetWidth}px`;
            num.style.textAlign = 'right';

            const counter = { val: 0 };
            num.textContent = '0';
            gsap.to(counter, {
                val: target,
                duration: 1.2,
                delay: 0.7 + i * 0.12,
                ease: 'power2.out',
                onUpdate: () => { num.textContent = Math.round(counter.val); }
            });
        });
    });

    /* -----------------------------------------
       1c. Hero — 專利徽章彈入 + 漂浮
       ----------------------------------------- */
    const heroBadge = document.querySelector('.slide-hero__badge');
    if (heroBadge) {
        gsap.from(heroBadge, {
            opacity: 0,
            scale: 0,
            rotation: -20,
            duration: 0.6,
            delay: 0.9,
            ease: 'back.out(2)'
        });
        gsap.to(heroBadge, {
            y: '+=10',
            rotation: 4,
            duration: 2.4,
            delay: 1.5,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1
        });
    }

    /* -----------------------------------------
       2. Intro — 圓形照片彈入、文字 & 票價卡淡入
       ----------------------------------------- */
    const intro = document.querySelector('.slide-intro');
    if (intro) {
        gsap.from('.slide-intro__photo', {
            opacity: 0,
            scale: 0.85,
            duration: 0.6,
            ease: 'back.out(1.2)',
            clearProps: 'all',
            scrollTrigger: st('.slide-intro__inner')
        });

        gsap.from(['.slide-intro__title', '.slide-intro__desc'], {
            opacity: 0,
            y: 20,
            duration: 0.5,
            stagger: 0.12,
            delay: 0.15,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: st('.slide-intro__inner')
        });

        gsap.from(['.price-card', '.slide-intro__note'], {
            opacity: 0,
            y: 15,
            duration: 0.4,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: st('.slide-intro__prices', 'top 90%')
        });

        // 彩虹裝飾：彈入後漂浮
        const introDeco = document.querySelector('.slide-intro__deco');
        if (introDeco) {
            gsap.from(introDeco, {
                opacity: 0,
                scale: 0,
                duration: 0.5,
                delay: 0.4,
                ease: 'back.out(2)',
                scrollTrigger: st('.slide-intro__inner')
            });
            gsap.to(introDeco, {
                y: '+=12',
                duration: 2.2,
                ease: 'sine.inOut',
                yoyo: true,
                repeat: -1
            });
        }
    }

    /* -----------------------------------------
       3. Feature — 照片滑入、專利貼紙蓋章、蠟筆瓶彈入、文字淡入
       ----------------------------------------- */
    const feature = document.querySelector('.slide-feature');
    if (feature) {
        // 照片區：只動外層 media，不動 Swiper 的 slide
        gsap.from('.slide-feature__media', {
            opacity: 0,
            x: -40,
            duration: 0.6,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: st('.slide-feature__inner')
        });

        // 專利貼紙：放大落下「蓋章」（手機版 CSS 有 rotate，結束後 clearProps 交還 CSS）
        gsap.from('.slide-feature__patent', {
            opacity: 0,
            scale: 1.8,
            duration: 0.45,
            delay: 0.45,
            ease: 'back.out(2.5)',
            clearProps: 'all',
            scrollTrigger: st('.slide-feature__inner')
        });

        gsap.from('.slide-feature__icon', {
            opacity: 0,
            y: 30,
            scale: 0.7,
            duration: 0.5,
            delay: 0.6,
            ease: 'back.out(1.6)',
            clearProps: 'all',
            scrollTrigger: st('.slide-feature__inner')
        });

        gsap.from(['.slide-feature__title', '.slide-feature__desc'], {
            opacity: 0,
            y: 20,
            duration: 0.5,
            stagger: 0.12,
            delay: 0.2,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: st('.slide-feature__text')
        });

        /* -----------------------------------------
           3b. Feature — 超人
               桌機：隨捲動從右側飛進來（只動 x / rotation）
               手機：淡入
               待機：上下飛 + 呼吸感（只動 y / scale，不跟飛入打架）
           ----------------------------------------- */
        const superhero = document.querySelector('.slide-feature__superhero');
        if (superhero) {
            const mmHero = gsap.matchMedia();

            mmHero.add('(min-width: 992px)', () => {
                gsap.fromTo(superhero,
                    { x: '45vw', rotation: -12, opacity: 0 },
                    {
                        x: 0,
                        rotation: 0,
                        opacity: 1,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: feature,
                            start: 'top 85%',
                            end: 'top 25%',
                            scrub: 1
                        }
                    }
                );
            });

            mmHero.add('(max-width: 991.98px)', () => {
                gsap.from(superhero, {
                    opacity: 0,
                    x: 40,
                    duration: 0.6,
                    ease: 'back.out(1.4)',
                    scrollTrigger: st(superhero, 'top 90%')
                });
            });

            gsap.to(superhero, {
                y: '-=12',
                scaleY: 1.03,
                duration: 1.4,
                ease: 'sine.inOut',
                yoyo: true,
                repeat: -1
            });
        }
    }

    /* -----------------------------------------
       4. Live — 標題淡入、手機依序淡入、對話泡泡彈出
       ----------------------------------------- */
    const live = document.querySelector('.slide-live');
    if (live) {
        gsap.from(['.slide-live .section-header', '.slide-live__desc'], {
            opacity: 0,
            y: 20,
            duration: 0.5,
            stagger: 0.12,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: st(live)
        });

        const mmLive = gsap.matchMedia();

        // 桌機：三支手機依序淡入（CSS 的傾斜角度由 GSAP 讀取後保留，結束 clearProps 交還 CSS）
        mmLive.add('(min-width: 992px)', () => {
            gsap.from('.slide-live__phone', {
                opacity: 0,
                y: '+=40',
                duration: 0.5,
                stagger: 0.12,
                ease: 'back.out(1.3)',
                clearProps: 'opacity,transform',
                scrollTrigger: st('.slide-live__phones')
            });
        });

        // 手機：Swiper 啟用中，整組輪播一起淡入
        mmLive.add('(max-width: 991.98px)', () => {
            gsap.from('.slide-live__swiper', {
                opacity: 0,
                y: 30,
                duration: 0.5,
                ease: 'power2.out',
                clearProps: 'all',
                scrollTrigger: st('.slide-live__phones')
            });
        });

        // 對話泡泡：彈出後輕微晃動
        gsap.utils.toArray('.slide-live__bubble').forEach((bubble, i) => {
            gsap.from(bubble, {
                opacity: 0,
                scale: 0,
                duration: 0.45,
                delay: 0.5 + i * 0.2,
                ease: 'back.out(2.2)',
                scrollTrigger: st('.slide-live__phones')
            });
            gsap.to(bubble, {
                rotation: i % 2 === 0 ? 3 : -3,
                duration: 1.6 + i * 0.3,
                ease: 'sine.inOut',
                yoyo: true,
                repeat: -1
            });
        });

        gsap.from('.slide-live__qrcode', {
            opacity: 0,
            y: 15,
            duration: 0.4,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: st('.slide-live__qrcode', 'top 95%')
        });

        // 背景裝飾漂浮（時間錯開；愛心、讚多加小角度擺動）
        gsap.utils.toArray('.slide-live__deco').forEach((deco, i) => {
            const swing = deco.matches('.slide-live__deco--heart, .slide-live__deco--thumb');
            gsap.to(deco, {
                y: i % 2 === 0 ? '+=12' : '-=12',
                rotation: swing ? '+=8' : '+=0',
                duration: 2 + i * 0.3,
                ease: 'sine.inOut',
                yoyo: true,
                repeat: -1,
                delay: i * 0.2
            });
        });
    }

    /* -----------------------------------------
       5. Rules — 女生從下浮入、標題淡入、規則依序滑入
       ----------------------------------------- */
    const rules = document.querySelector('.slide-rules');
    if (rules) {
        // 女生：只動 img（外層 visual 有 clip-path 裁腳，不能動）
        gsap.from('.slide-rules__visual img', {
            opacity: 0,
            y: 60,
            duration: 0.7,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: st('.slide-rules__inner')
        });

        gsap.from('.slide-rules__title', {
            opacity: 0,
            y: 20,
            duration: 0.5,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: st('.slide-rules__inner')
        });

        gsap.from('.slide-rules__item', {
            opacity: 0,
            x: -30,
            duration: 0.45,
            stagger: 0.08,
            delay: 0.2,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: st('.slide-rules__list', 'top 90%')
        });

        /* -----------------------------------------
           5b. Rules — 綠色小人隨捲動溜下彩虹
               從畫面右側外溜入 → 沿彩虹 → 從左側溜出畫面
               軌道 = 紅色色帶上緣（彩虹帶 SVG 座標），畫面外沿切線延伸
               autoRotate 偏移量：經過設計稿位置時角度 = 設計稿角度，其餘跟著彩虹坡度轉
           ----------------------------------------- */
        gsap.registerPlugin(MotionPathPlugin);

        const riders = {
            desktop: {
                el: '.slide-rules__rider--desktop .slide-rules__rider-img',
                start: { x: 1854.7, y: 160.8, rotation: 48.29 },
                rotateOffset: -134.07,
                end: 'center 10%',
                path: [[1808.6, 158.9], [1762.4, 156.9], [1716.2, 154.9], [1670, 152.9], [1624.7, 151.8], [1579.4, 152.1], [1533.9, 153.7], [1488.5, 156.7], [1442.9, 160.8], [1397.3, 166], [1351.7, 172.2], [1306, 179.4], [1260.3, 187.4], [1214.6, 196.6], [1168.9, 206.4], [1123.1, 216.9], [1077.3, 228.3], [1031.5, 240.3], [985.6, 253.1], [939.8, 266.8], [894, 280.9], [848.1, 295.7], [801.8, 310.8], [755, 325.3], [708.1, 338.7], [661.2, 350.5], [614.3, 360.7], [567.4, 369.6], [520.5, 377.1], [473.5, 383.2], [426.5, 387.9], [379.6, 391], [332.5, 392.6], [285.6, 392.7], [238.5, 391.3], [191.5, 388.3], [144.4, 383.5], [97.3, 377.3], [50.3, 369.3], [3.2, 359.6], [-43, 349.3], [-89.2, 338.9], [-135.3, 328.4], [-181.5, 318]]
            },
            mobile: {
                el: '.slide-rules__rider--mobile .slide-rules__rider-img',
                start: { x: 438.4, y: 16.7, rotation: 43.49 },
                rotateOffset: -122.87,
                end: 'bottom 20%',
                path: [[428.1, 19.2], [417.8, 21.4], [407.4, 23.7], [397.1, 26.2], [386.7, 28.5], [376.4, 30.7], [366.1, 33.2], [355.9, 35.5], [345.6, 37.9], [335.4, 40.7], [325.1, 43.3], [314.9, 45.9], [304.7, 49], [294.4, 51.8], [284.2, 54.7], [273.9, 58], [263.7, 61.1], [253.4, 64.3], [243.1, 67.8], [232.8, 71.1], [222.4, 74.4], [211.8, 77.9], [201.3, 81], [190.8, 83.8], [180.3, 86.8], [169.7, 89.3], [159.2, 91.9], [148.7, 94], [138.1, 96], [127.6, 98], [117, 99.6], [106.5, 101.1], [95.9, 102.5], [85.4, 103.7], [74.8, 104.6], [64.3, 105.4], [53.7, 106], [43.1, 106.4], [32.6, 106.7], [22, 106.7], [11.4, 106.5], [1.1, 106.2], [-9.3, 106], [-19.6, 105.7], [-30, 105.4], [-40.3, 105.1], [-50.6, 104.9], [-61, 104.6]]
            }
        };

        const slideRider = (rider) => {
            const img = document.querySelector(rider.el);
            if (!img) return;

            // 陣列軌道會從目前位置出發，先放到畫面外的起點
            gsap.set(img, { ...rider.start, transformOrigin: '50% 50%' });
            gsap.to(img, {
                motionPath: {
                    path: rider.path.map(([x, y]) => ({ x, y })),
                    autoRotate: rider.rotateOffset
                },
                ease: 'none',
                scrollTrigger: {
                    trigger: '.slide-rules__band',
                    start: 'top 90%',
                    end: rider.end,
                    scrub: 1
                }
            });
        };

        const mmRider = gsap.matchMedia();
        mmRider.add('(min-width: 992px)', () => slideRider(riders.desktop));
        mmRider.add('(max-width: 991.98px)', () => slideRider(riders.mobile));
    }
});
