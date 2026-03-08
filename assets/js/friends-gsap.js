/* =========================================
   friends-gsap.js - 角色介紹頁 GSAP 動畫
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

    // Helper：快速產生 scrollTrigger 設定
    const st = (trigger, start = 'top 85%') => ({ trigger, start, once: true });

    /* -----------------------------------------
       1. Hero — 標題 & 描述淡入
       ----------------------------------------- */
    gsap.from('.char-hero__title', {
        opacity: 0,
        y: 20,
        duration: 0.5,
        ease: 'power2.out'
    });
    gsap.from('.char-hero__desc', {
        opacity: 0,
        y: 15,
        duration: 0.4,
        delay: 0.15,
        ease: 'power2.out'
    });

    /* -----------------------------------------
       1b. Hero — 彩虹 & 角色彈入
       ----------------------------------------- */
    gsap.from('.char-hero__rainbow', {
        opacity: 0,
        scale: 0.8,
        duration: 0.5,
        delay: 0.1,
        ease: 'power2.out',
        clearProps: 'all'
    });

    const heroChars = gsap.utils.toArray([
        '.char-hero__char--superman',
        '.char-hero__char--sister',
        '.char-hero__char--brother',
        '.char-hero__char--mom'
    ]);
    gsap.from(heroChars, {
        opacity: 0,
        y: 30,
        scale: 0.7,
        duration: 0.4,
        stagger: 0.08,
        delay: 0.2,
        ease: 'back.out(1.3)',
        clearProps: 'all'
    });

    /* -----------------------------------------
       1b-2. Hero — 角色待機動畫（進場後啟動）
       ----------------------------------------- */
    // Superman — 卡通彈跳（squash & stretch）
    const superman = document.querySelector('.char-hero__char--superman');
    if (superman) {
        const tl = gsap.timeline({ delay: 0.9 });
        tl.to(superman, { y: '-4%', scaleX: 0.98, scaleY: 1.03, duration: 0.25, ease: 'power2.out' })
          .to(superman, { y: 0, scaleX: 1.03, scaleY: 0.98, duration: 0.12, ease: 'power2.in' })
          .to(superman, { scaleX: 1, scaleY: 1, duration: 0.3, ease: 'elastic.out(1, 0.4)' });
    }

    // Brother — 走路左右搖擺
    const brother = document.querySelector('.char-hero__char--brother');
    if (brother) {
        const tl = gsap.timeline({ repeat: -1, delay: 1.0 });
        tl.to(brother, { x: '2%', y: '-3%', rotation: 2, scaleY: 1.01, duration: 0.4, ease: 'sine.inOut' })
          .to(brother, { x: 0, y: 0, rotation: 0, scaleY: 0.98, duration: 0.35, ease: 'sine.inOut' })
          .to(brother, { x: '-2%', y: '-3%', rotation: -2, scaleY: 1.01, duration: 0.4, ease: 'sine.inOut' })
          .to(brother, { x: 0, y: 0, rotation: 0, scaleY: 1, duration: 0.35, ease: 'sine.inOut' });
    }

    // Sister — 扭腰搖擺
    const sister = document.querySelector('.char-hero__char--sister');
    if (sister) {
        const tl = gsap.timeline({ repeat: -1, delay: 1.2 });
        tl.to(sister, { skewX: -3, rotation: 2, duration: 0.7, ease: 'sine.inOut' })
          .to(sister, { skewX: 0, rotation: 0, duration: 0.4, ease: 'sine.inOut' })
          .to(sister, { skewX: 3, rotation: -2, duration: 0.7, ease: 'sine.inOut' })
          .to(sister, { skewX: 0, rotation: 0, duration: 0.4, ease: 'sine.inOut' });
    }

    // Mom — 左右輕搖
    const mom = document.querySelector('.char-hero__char--mom');
    if (mom) {
        gsap.to(mom, {
            rotation: 4, transformOrigin: 'bottom center',
            duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.1
        });
    }

    /* -----------------------------------------
       1c. Hero — 雲朵漂浮
       ----------------------------------------- */
    const clouds = gsap.utils.toArray('.char-hero__cloud');
    clouds.forEach((cloud, i) => {
        gsap.to(cloud, {
            x: '+=20',
            y: '+=8',
            duration: 3 + (i * 0.5),
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            delay: i * 0.3
        });
    });

    /* -----------------------------------------
       2. 角色列表 — char-item stagger 淡入
       ----------------------------------------- */
    const charItems = gsap.utils.toArray('.char-list__item');
    charItems.forEach(item => {
        gsap.from(item, {
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: st(item, 'top 90%')
        });
    });

    /* -----------------------------------------
       2b. 角色 deco 漂浮
       ----------------------------------------- */
    const charDecos = gsap.utils.toArray('.char-deco');
    charDecos.forEach((deco, i) => {
        gsap.to(deco, {
            y: '+=10',
            duration: 2 + (i * 0.2),
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            delay: i * 0.15
        });
    });

    /* -----------------------------------------
       2c. BG Deco 視差 + 漂浮
       ----------------------------------------- */
    const bgDecos = gsap.utils.toArray('.bg-deco');
    bgDecos.forEach((deco, i) => {
        gsap.to(deco, {
            yPercent: i % 2 === 0 ? -30 : -50,
            ease: 'none',
            scrollTrigger: {
                trigger: deco.closest('section'),
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });
        gsap.to(deco, {
            y: '+=15',
            duration: 2.5 + (i * 0.3),
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1
        });
    });

    /* -----------------------------------------
       3. 周邊商品 — product-card stagger 淡入
       ----------------------------------------- */
    const productCards = gsap.utils.toArray('.merch-section .product-card');
    if (productCards.length) {
        gsap.from(productCards, {
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: st('.merch-section .product-grid', 'top 90%')
        });
    }

});
