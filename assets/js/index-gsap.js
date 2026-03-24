/* =========================================
   index-gsap.js - 首頁 GSAP 動畫
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

    // Helper：快速產生 scrollTrigger 設定
    const st = (trigger, start = 'top 85%') => ({ trigger, start, once: true });

    /* -----------------------------------------
       1. Hero — 標題 & 按鈕淡入
       ----------------------------------------- */
    gsap.from('.hero-title-img', {
        opacity: 0,
        y: 20,
        duration: 0.5,
        ease: 'power2.out'
    });
    gsap.from('.hero-subtitle', {
        opacity: 0,
        duration: 0.4,
        delay: 0.15,
        ease: 'power2.out'
    });
    gsap.from('.hero-text-area .btn-action', {
        opacity: 0,
        y: 10,
        duration: 0.4,
        delay: 0.25,
        ease: 'power2.out',
        clearProps: 'all'
    });

    /* -----------------------------------------
       1b. Hero — 城堡 & 角色彈入
       ----------------------------------------- */
    gsap.from('.hero-casle', {
        opacity: 0,
        scale: 0.85,
        duration: 0.6,
        delay: 0.1,
        ease: 'power2.out',
        clearProps: 'all'
    });

    /* -----------------------------------------
       1b-2. Hero — 汽車引擎震動
       ----------------------------------------- */
    const heroCar = document.querySelector('.hero-car');
    if (heroCar) {
        gsap.to(heroCar, {
            scaleY: 1.008,
            duration: 0.06,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            transformOrigin: 'center bottom'
        });
    }

    const heroMascots = gsap.utils.toArray([
        '.hero-mascot-crayon',
        '.hero-mascot-mom',
        '.hero-mascot-bro',
        '.hero-mascot-sis'
    ]);
    gsap.from(heroMascots, {
        opacity: 0,
        y: 30,
        scale: 0.7,
        duration: 0.4,
        stagger: 0.08,
        delay: 0.3,
        ease: 'back.out(1.3)',
        clearProps: 'all'
    });

    /* -----------------------------------------
       1b-3. Hero — 角色待機動畫（good-walk 風格）
       ----------------------------------------- */
    // crayon — 彈跳（good-jump 風格）
    const heroCrayon = document.querySelector('.hero-mascot-crayon');
    if (heroCrayon) {
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 6.0, delay: 1.0 });
        tl.to(heroCrayon, { y: '-6%', scale: 1.03, duration: 0.3, ease: 'power2.out' })
          .to(heroCrayon, { y: 0, scale: 1, duration: 0.2, ease: 'power2.in' })
          .to(heroCrayon, { y: '-3%', scale: 1.01, duration: 0.18, ease: 'power2.out' })
          .to(heroCrayon, { y: 0, scale: 1, duration: 0.15, ease: 'power2.in' });
    }

    // mom — 扭腰擺動
    const heroMom = document.querySelector('.hero-mascot-mom');
    if (heroMom) {
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 4.0, delay: 1.3 });
        tl.to(heroMom, { skewX: -3, rotation: 2, duration: 0.6, ease: 'sine.inOut' })
          .to(heroMom, { skewX: 0, rotation: 0, duration: 0.35, ease: 'sine.inOut' })
          .to(heroMom, { skewX: 3, rotation: -2, duration: 0.6, ease: 'sine.inOut' })
          .to(heroMom, { skewX: 0, rotation: 0, duration: 0.35, ease: 'sine.inOut' });
    }

    // bro — 走路三步後停住
    const heroBro = document.querySelector('.hero-mascot-bro');
    if (heroBro) {
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 3.0, delay: 1.6 });
        tl.to(heroBro, { x: '4%', y: '-6%', rotation: 4, scaleY: 1.02, duration: 0.28, ease: 'sine.inOut' })
          .to(heroBro, { x: 0, y: 0, rotation: 0, scaleY: 0.95, duration: 0.22, ease: 'sine.inOut' })
          .to(heroBro, { x: '-4%', y: '-6%', rotation: -4, scaleY: 1.02, duration: 0.28, ease: 'sine.inOut' })
          .to(heroBro, { x: 0, y: 0, rotation: 0, scaleY: 1, duration: 0.25, ease: 'back.out(1.5)' });
    }

    // sis — 三步走
    const heroSis = document.querySelector('.hero-mascot-sis');
    if (heroSis) {
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 3.8, delay: 1.9 });
        tl.to(heroSis, { x: '4%', y: '-6%', rotation: 4, scaleY: 1.02, duration: 0.28, ease: 'sine.inOut' })
          .to(heroSis, { x: 0, y: 0, rotation: 0, scaleY: 0.95, duration: 0.22, ease: 'sine.inOut' })
          .to(heroSis, { x: '-4%', y: '-6%', rotation: -4, scaleY: 1.02, duration: 0.28, ease: 'sine.inOut' })
          .to(heroSis, { x: 0, y: 0, rotation: 0, scaleY: 1, duration: 0.25, ease: 'back.out(1.5)' });
    }

    /* -----------------------------------------
       1c. Hero — 雲朵漂浮
       ----------------------------------------- */
    const heroClouds = gsap.utils.toArray(['.hero-cloud-left', '.hero-cloud-right']);
    heroClouds.forEach((cloud, i) => {
        gsap.to(cloud, {
            x: i === 0 ? '+=15' : '-=15',
            y: '+=8',
            duration: 3.5 + (i * 0.5),
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1
        });
    });

    // 手機版左上角雲朵漂浮
    const mmCloud = gsap.matchMedia();
    mmCloud.add('(max-width: 991px)', () => {
        const mobileCloud = document.querySelector('.hero-cloud-mobile');
        if (mobileCloud) {
            gsap.to(mobileCloud, {
                x: '+=12',
                y: '+=8',
                duration: 4,
                ease: 'sine.inOut',
                yoyo: true,
                repeat: -1
            });
        }
    });

    /* -----------------------------------------
       1d. Hero — Polaroid 漂浮
       ----------------------------------------- */
    const polaroids = gsap.utils.toArray('.hero-polaroid');
    polaroids.forEach((p, i) => {
        gsap.from(p, {
            opacity: 0,
            scale: 0.6,
            rotation: (i % 2 === 0 ? -10 : 10),
            duration: 0.5,
            delay: 0.5 + (i * 0.1),
            ease: 'back.out(1.2)',
            clearProps: 'opacity,scale,rotation'
        });
        gsap.to(p, {
            y: '+=10',
            duration: 2.5 + (i * 0.3),
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            delay: i * 0.2
        });
    });

    /* -----------------------------------------
       2. 營業資訊雲 淡入
       ----------------------------------------- */
    gsap.from('.hero-info-cloud', {
        opacity: 0,
        y: 15,
        duration: 0.5,
        ease: 'power2.out',
        scrollTrigger: st('.hero-info-cloud', 'top 95%')
    });

    /* -----------------------------------------
       3. Features — DIY 區塊淡入
       ----------------------------------------- */
    gsap.from('.feature-row', {
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        clearProps: 'all',
        scrollTrigger: st('.feature-row')
    });

    // Feature deco 漂浮
    const featureDecos = gsap.utils.toArray(['.deco-pin', '.deco-flower', '.deco-pinwheel']);
    featureDecos.forEach((deco, i) => {
        gsap.to(deco, {
            y: '+=10',
            duration: 2 + (i * 0.3),
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            delay: i * 0.2
        });
    });

    /* -----------------------------------------
       3b. Features — 溜滑梯區塊
       ----------------------------------------- */
    const slideSection = document.querySelector('.feature-slide');
    if (slideSection) {
        gsap.from('.feature-slide__text', {
            opacity: 0,
            y: 20,
            duration: 0.5,
            ease: 'power2.out',
            scrollTrigger: st('.feature-slide')
        });

        // 角色 scrub 滑入 — 桌機限定（手機版直接顯示在 CSS 位置）
        const mm = gsap.matchMedia();
        mm.add('(min-width: 992px)', () => {
            gsap.from('.feature-slide__char--crayon', {
                y: -240,
                scrollTrigger: {
                    trigger: '.feature-slide__visual',
                    start: 'top 90%',
                    end: 'top 30%',
                    scrub: 1
                }
            });
            gsap.from('.feature-slide__char--bro', {
                y: -160,
                scrollTrigger: {
                    trigger: '.feature-slide__visual',
                    start: 'top 85%',
                    end: 'top 25%',
                    scrub: 1
                }
            });
            gsap.from('.feature-slide__char--sis', {
                x: 150,
                y: -120,
                scrollTrigger: {
                    trigger: '.feature-slide__visual',
                    start: 'top 80%',
                    end: 'top 20%',
                    scrub: 1
                }
            });
        });

        // 溜滑梯雲朵漂浮
        gsap.to('.feature-slide__cloud--1', {
            x: '+=20',
            y: '+=8',
            duration: 3.5,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1
        });
    }

    /* -----------------------------------------
       4. 產品區 — card stagger 淡入
       ----------------------------------------- */
    const productCards = gsap.utils.toArray('.product-section .product-card');
    if (productCards.length) {
        gsap.from(productCards, {
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: st('.product-section .product-grid', 'top 90%')
        });
    }

    // 產品 deco 漂浮
    const productDecos = gsap.utils.toArray('.product-deco');
    productDecos.forEach((deco, i) => {
        gsap.to(deco, {
            y: '+=12',
            duration: 2.2 + (i * 0.3),
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            delay: i * 0.2
        });
    });


    /* -----------------------------------------
       5. 好評分享 — review-card stagger 淡入
       ----------------------------------------- */
    const reviewCards = gsap.utils.toArray('.review-card');
    if (reviewCards.length) {
        gsap.from(reviewCards, {
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: st('.reviews-wrapper', 'top 90%')
        });
    }

    /* -----------------------------------------
       6. 品牌區 — blob 圖淡入 + deco 漂浮
       ----------------------------------------- */
    const brandBlobs = gsap.utils.toArray('.blob-image-wrapper');
    brandBlobs.forEach((blob, i) => {
        gsap.from(blob, {
            opacity: 0,
            scale: 0.85,
            duration: 0.6,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: st(blob)
        });
        // 雲朵漂浮
        gsap.to(blob, {
            y: i % 2 === 0 ? '+=10' : '-=10',
            duration: 3 + (i * 0.6),
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            delay: i * 0.4
        });
    });

    // Brand deco 漂浮
    const brandDecos = gsap.utils.toArray('.brand-deco');
    brandDecos.forEach((deco, i) => {
        gsap.to(deco, {
            y: '+=12',
            duration: 2 + (i * 0.25),
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            delay: i * 0.15
        });
    });


    /* -----------------------------------------
       7. 品質區 — mascot 彈入 + cert stagger 淡入
       ----------------------------------------- */
    const qualitySection = document.querySelector('.quality-section');
    if (qualitySection) {
        gsap.from('.mascot-img', {
            opacity: 0,
            y: 20,
            scale: 0.8,
            duration: 0.6,
            ease: 'back.out(1.2)',
            clearProps: 'all',
            scrollTrigger: st('.quality-visual')
        });

        gsap.from('.badge-quality', {
            opacity: 0,
            scale: 0,
            duration: 0.5,
            delay: 0.3,
            ease: 'back.out(2)',
            clearProps: 'all',
            scrollTrigger: st('.quality-visual')
        });

        const certImgs = gsap.utils.toArray('.cert-img');
        if (certImgs.length) {
            gsap.from(certImgs, {
                opacity: 0,
                duration: 0.4,
                stagger: 0.1,
                ease: 'power2.out',
                clearProps: 'all',
                scrollTrigger: st('.cert-group', 'top 90%')
            });
        }
    }

});
