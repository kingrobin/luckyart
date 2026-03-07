/* =========================================
   brand-gsap.js - 品牌頁 GSAP 動畫
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

    /* -----------------------------------------
       1. Hero — 標題 & 描述淡入
       ----------------------------------------- */
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        gsap.from('.main-title', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: 'power2.out'
        });
        gsap.from('.hero-desc', {
            opacity: 0,
            y: 20,
            duration: 0.6,
            delay: 0.3,
            ease: 'power2.out'
        });
    }

    /* -----------------------------------------
       1b. Hero — 圓形圖片 scale 彈入
       ----------------------------------------- */
    const circles = gsap.utils.toArray(['.circle-castle', '.circle-girl']);
    if (circles.length) {
        gsap.from(circles, {
            scale: 0,
            opacity: 0,
            duration: 0.7,
            stagger: 0.15,
            delay: 0.4,
            ease: 'back.out(1.4)',
            clearProps: 'all'
        });
    }

    /* -----------------------------------------
       1c. Hero — Deco 漂浮
       ----------------------------------------- */
    const heroDecos = gsap.utils.toArray('.hero-deco');
    heroDecos.forEach((deco, i) => {
        // 進場：隨機延遲淡入
        gsap.from(deco, {
            opacity: 0,
            scale: 0.5,
            duration: 0.6,
            delay: 0.5 + (i * 0.1),
            ease: 'back.out(1.2)',
            clearProps: 'opacity,scale'
        });

        // 無限漂浮待機
        gsap.to(deco, {
            y: '+=12',
            duration: 2.2 + (i * 0.25),
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            delay: i * 0.15
        });
    });

    /* -----------------------------------------
       2. 全球布局 — 地圖 + Location + 箭頭
       ----------------------------------------- */
    const mapWrap = document.querySelector('.global-map-wrap');
    if (mapWrap) {
        const mapTl = gsap.timeline({
            scrollTrigger: {
                trigger: '.brand-global',
                start: 'top 85%',
                once: true
            }
        });

        // 地圖淡入
        mapTl.from('.global-map-img', {
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out'
        })
        // Location pins 彈跳進場
        .from(gsap.utils.toArray('.map-location'), {
            scale: 0,
            opacity: 0,
            duration: 0.4,
            stagger: 0.1,
            ease: 'back.out(2)',
            clearProps: 'all'
        }, '-=0.2')
        // 箭頭由中心向外展開
        .from('.map-arrow-1', {
            scaleX: 0,
            opacity: 0,
            transformOrigin: 'left center',
            duration: 0.5,
            ease: 'power2.out',
            clearProps: 'all'
        }, '-=0.1')
        .from('.map-arrow-2', {
            scaleY: 0,
            opacity: 0,
            transformOrigin: 'center top',
            duration: 0.4,
            ease: 'power2.out',
            clearProps: 'all'
        }, '-=0.3')
        .from('.map-arrow-3', {
            scaleY: 0,
            opacity: 0,
            transformOrigin: 'center bottom',
            duration: 0.4,
            ease: 'power2.out',
            clearProps: 'all'
        }, '-=0.3');

        // 箭頭 loop — clip-path 遮罩掃動
        // arrow-1: 水平，從左往右
        gsap.fromTo('.map-arrow-1',
            { clipPath: 'inset(0 100% 0 0)' },
            { clipPath: 'inset(0 0% 0 0)', duration: 1.2, ease: 'power1.inOut', repeat: -1, repeatDelay: 0.8 }
        );
        // arrow-2: 垂直，從上往下
        gsap.fromTo('.map-arrow-2',
            { clipPath: 'inset(0 0 100% 0)' },
            { clipPath: 'inset(0 0 0% 0)', duration: 1.2, ease: 'power1.inOut', repeat: -1, repeatDelay: 0.8, delay: 0.3 }
        );
        // arrow-3: 垂直，從下往上
        gsap.fromTo('.map-arrow-3',
            { clipPath: 'inset(100% 0 0 0)' },
            { clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'power1.inOut', repeat: -1, repeatDelay: 0.8, delay: 0.6 }
        );
    }

    /* -----------------------------------------
       4. 我們的優勢 — advantage-card stagger 淡入
       ----------------------------------------- */
    const advantageCards = gsap.utils.toArray('.advantage-card');
    if (advantageCards.length) {
        gsap.from(advantageCards, {
            opacity: 0,
            duration: 0.5,
            stagger: 0.12,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: {
                trigger: '.advantage-grid',
                start: 'top 90%',
                once: true
            }
        });
    }

    /* -----------------------------------------
       8. 工作坊 — 照片 & 核心圖淡入 + Deco 漂浮 + 理念文字
       ----------------------------------------- */
    const workshopSection = document.querySelector('.about-workshop');
    if (workshopSection) {
        // 照片 & 核心圖淡入
        gsap.from('.about-workshop__photo', {
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '.about-workshop__content',
                start: 'top 85%',
                once: true
            }
        });
        gsap.from('.about-workshop__diagram', {
            opacity: 0,
            scale: 0.8,
            duration: 0.6,
            ease: 'back.out(1.2)',
            clearProps: 'all',
            scrollTrigger: {
                trigger: '.about-workshop__diagram-box',
                start: 'top 85%',
                once: true
            }
        });

        // Philosophy 文字 stagger 淡入
        const philosophyTexts = gsap.utils.toArray('.about-workshop__text');
        if (philosophyTexts.length) {
            gsap.from(philosophyTexts, {
                opacity: 0,
                y: 15,
                duration: 0.5,
                stagger: 0.12,
                ease: 'power2.out',
                clearProps: 'all',
                scrollTrigger: {
                    trigger: '.about-workshop__philosophy',
                    start: 'top 90%',
                    once: true
                }
            });
        }

        // Workshop deco 漂浮
        const workshopDecos = gsap.utils.toArray('.workshop-deco');
        workshopDecos.forEach((deco, i) => {
            gsap.to(deco, {
                y: '+=12',
                duration: 2.2 + (i * 0.3),
                ease: 'sine.inOut',
                yoyo: true,
                repeat: -1,
                delay: i * 0.2
            });
        });
    }

    /* -----------------------------------------
       9. CTA Banner — 標題 + 文字 + 按鈕淡入
       ----------------------------------------- */
    const ctaBanner = document.querySelector('.cta-banner');
    if (ctaBanner) {
        const ctaTl = gsap.timeline({
            scrollTrigger: {
                trigger: '.cta-banner',
                start: 'top 85%',
                once: true
            }
        });

        ctaTl.from('.cta-banner__title', {
            opacity: 0,
            y: 20,
            duration: 0.5,
            ease: 'power2.out'
        })
        .from('.cta-banner__text', {
            opacity: 0,
            duration: 0.4,
            ease: 'power2.out'
        }, '-=0.2')
        .from(gsap.utils.toArray('.cta-banner__actions .btn'), {
            opacity: 0,
            y: 10,
            duration: 0.4,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'all'
        }, '-=0.1');
    }

});
