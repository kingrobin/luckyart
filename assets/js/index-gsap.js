/* =========================================
   index-gsap.js - 首頁 GSAP 動畫
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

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
        scrollTrigger: {
            trigger: '.hero-info-cloud',
            start: 'top 95%',
            once: true
        }
    });

    /* -----------------------------------------
       3. Features — DIY 區塊淡入
       ----------------------------------------- */
    gsap.from('.feature-row', {
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        clearProps: 'all',
        scrollTrigger: {
            trigger: '.feature-row',
            start: 'top 85%',
            once: true
        }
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
            scrollTrigger: {
                trigger: '.feature-slide',
                start: 'top 85%',
                once: true
            }
        });

        // superman & brother — 垂直滑入
        const slideTrigger = {
            trigger: '.feature-slide__visual',
            start: 'top 85%',
            once: true
        };
        gsap.from(['.feature-slide__char--superman', '.feature-slide__char--brother'], {
            opacity: 0,
            y: -60,
            duration: 0.6,
            stagger: 0.15,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: slideTrigger
        });

        // sister — 斜向滑入
        gsap.from('.feature-slide__char--sister', {
            opacity: 0,
            x: 80,
            y: -60,
            duration: 0.6,
            delay: 0.3,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: { ...slideTrigger }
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
            scrollTrigger: {
                trigger: '.product-section .product-grid',
                start: 'top 90%',
                once: true
            }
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
            scrollTrigger: {
                trigger: '.reviews-wrapper',
                start: 'top 90%',
                once: true
            }
        });
    }

    /* -----------------------------------------
       6. 品牌區 — blob 圖淡入 + deco 漂浮
       ----------------------------------------- */
    const brandBlobs = gsap.utils.toArray('.blob-image-wrapper');
    brandBlobs.forEach(blob => {
        gsap.from(blob, {
            opacity: 0,
            scale: 0.85,
            duration: 0.6,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: {
                trigger: blob,
                start: 'top 85%',
                once: true
            }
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
            scrollTrigger: {
                trigger: '.quality-visual',
                start: 'top 85%',
                once: true
            }
        });

        gsap.from('.badge-quality', {
            opacity: 0,
            scale: 0,
            duration: 0.5,
            delay: 0.3,
            ease: 'back.out(2)',
            clearProps: 'all',
            scrollTrigger: {
                trigger: '.quality-visual',
                start: 'top 85%',
                once: true
            }
        });

        const certImgs = gsap.utils.toArray('.cert-img');
        if (certImgs.length) {
            gsap.from(certImgs, {
                opacity: 0,
                duration: 0.4,
                stagger: 0.1,
                ease: 'power2.out',
                clearProps: 'all',
                scrollTrigger: {
                    trigger: '.cert-group',
                    start: 'top 90%',
                    once: true
                }
            });
        }
    }

});
