/* =========================================
   contact.js - 聯絡我們頁 GSAP 動畫
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

    /* -----------------------------------------
       1. Hero 背景視差
       ----------------------------------------- */
    const heroBg = document.querySelector('.hero-bg-img');
    if (heroBg) {
        gsap.to(heroBg, {
            yPercent: 35,
            ease: 'none',
            scrollTrigger: {
                trigger: '.contact-hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true
            }
        });
    }

    /* -----------------------------------------
       2. Contact Cards 進場 (stagger fade up)
       ----------------------------------------- */
    const contactCards = gsap.utils.toArray('.contact-card');
    if (contactCards.length) {
        gsap.from(contactCards, {
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: {
                trigger: '.contact-grid',
                start: 'top 90%',
                once: true
            }
        });
    }

    /* -----------------------------------------
       5. Person Cards 進場 (stagger)
       ----------------------------------------- */
    const personCards = gsap.utils.toArray('.person-card');
    if (personCards.length) {
        gsap.from(personCards, {
            opacity: 0,
            duration: 0.4,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'all',
            scrollTrigger: {
                trigger: '.contact-person-grid',
                start: 'top 90%',
                once: true
            }
        });
    }

    /* -----------------------------------------
       6. BG Deco 視差漂浮
       ----------------------------------------- */
    const decos = gsap.utils.toArray('.bg-deco');
    decos.forEach((deco, i) => {
        // 視差滾動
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

        // 無限漂浮待機
        gsap.to(deco, {
            y: '+=15',
            duration: 2.5 + (i * 0.3),
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1
        });
    });

});
