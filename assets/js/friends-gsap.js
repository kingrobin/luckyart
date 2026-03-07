/* =========================================
   friends-gsap.js - 角色介紹頁 GSAP 動畫
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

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
            scrollTrigger: {
                trigger: item,
                start: 'top 90%',
                once: true
            }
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
            scrollTrigger: {
                trigger: '.merch-section .product-grid',
                start: 'top 90%',
                once: true
            }
        });
    }

});
