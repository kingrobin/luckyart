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
        // 待機：不搖晃，定時從左下往右上掃過一道光
        const shine = heroBadge.querySelector('.slide-hero__badge-shine');
        if (shine) {
            gsap.fromTo(shine,
                { backgroundPosition: '100% 0%' },
                {
                    backgroundPosition: '0% 100%', // 左下 → 右上
                    duration: 1.2,
                    delay: 1.6,
                    ease: 'power2.inOut',
                    repeat: -1,
                    repeatDelay: 2.5
                }
            );
        }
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
                start: { x: 1855.6, y: 138.8, rotation: 48.29 },
                rotateOffset: -134.07,
                end: 'center 10%',
                path: [[1809.5, 136.9], [1763.4, 134.9], [1717.2, 132.9], [1670.7, 130.9], [1624.9, 129.8], [1578.9, 130.1], [1532.8, 131.7], [1486.8, 134.8], [1440.7, 138.9], [1394.6, 144.2], [1348.5, 150.4], [1302.4, 157.7], [1256.2, 165.8], [1210.1, 175.1], [1164.1, 184.9], [1118.0, 195.5], [1071.9, 207.0], [1025.8, 219.1], [979.5, 232.0], [933.4, 245.7], [887.4, 259.9], [841.3, 274.8], [795.1, 289.8], [748.7, 304.2], [702.4, 317.5], [656.2, 329.1], [609.9, 339.1], [563.6, 347.9], [517.3, 355.3], [471.0, 361.3], [424.7, 366.0], [378.5, 369.0], [332.1, 370.6], [285.9, 370.7], [239.5, 369.3], [193.3, 366.4], [147.0, 361.6], [100.6, 355.5], [54.4, 347.7], [7.8, 338.1], [-38.2, 327.8], [-84.3, 317.4], [-130.4, 306.9], [-176.7, 296.5]]
            },
            mobile: {
                el: '.slide-rules__rider--mobile .slide-rules__rider-img',
                start: { x: 436.6, y: 9.3, rotation: 43.49 },
                rotateOffset: -122.87,
                end: 'bottom 20%',
                path: [[426.4, 11.8], [416.2, 14.0], [405.7, 16.3], [395.4, 18.8], [385.1, 21.1], [374.7, 23.3], [364.4, 25.8], [354.2, 28.1], [343.7, 30.5], [333.5, 33.4], [323.2, 35.9], [312.9, 38.6], [302.6, 41.7], [292.4, 44.5], [282.0, 47.4], [271.6, 50.8], [261.5, 53.8], [251.1, 57.1], [240.7, 60.6], [230.5, 63.9], [220.1, 67.2], [209.5, 70.7], [199.2, 73.7], [188.8, 76.5], [178.4, 79.5], [167.9, 81.9], [157.5, 84.5], [147.3, 86.5], [136.7, 88.5], [126.3, 90.5], [115.9, 92.1], [105.5, 93.6], [95.0, 95.0], [84.6, 96.1], [74.2, 97.0], [63.8, 97.8], [53.3, 98.4], [42.8, 98.8], [32.5, 99.1], [22.1, 99.1], [11.6, 98.9], [1.3, 98.6], [-9.1, 98.4], [-19.4, 98.1], [-29.8, 97.8], [-40.1, 97.5], [-50.4, 97.3], [-60.8, 97.0]]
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
