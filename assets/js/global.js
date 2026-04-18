/**
 * Global JavaScript for Lucky Art
 * 整理日期: 2026-01-16
 */

document.addEventListener("DOMContentLoaded", () => {
    initApp();
});

// 應用程式主入口
function initApp() {
    // 1. 載入共用組件 (Header/Footer)
    // 傳入 callback 確保載入後才執行相關邏輯
    loadComponent('inject-header', 'components/header.inc', initMobileMenu);
    loadComponent('inject-footer', 'components/footer.inc', initGoTopButton);
    loadComponent('inject-chat', 'components/chat-panel.inc', initChatPanel);

    // 2. 初始化線上客服面板 (無 inject-chat 的頁面，直接初始化 inline HTML)
    if (!document.getElementById('inject-chat')) initChatPanel();

    // 3. 初始化表單驗證 (有表單才執行)
    initFormValidation();

    // 4. 初始化頁面上的輪播圖
    initSimpleSlider('diy-slider');
    initProductionSlider();
}

/* =========================================
   1. Component Loader (組件載入器)
   ========================================= */
const loadComponent = async (elementId, filePath, callback = null) => {
    const element = document.getElementById(elementId);
    if (!element) return;

    try {
        const response = await fetch(filePath);
        if (!response.ok) throw new Error(`無法載入 ${filePath}`);
        
        const html = await response.text();
        element.innerHTML = html;

        // 如果有傳入回呼函式，則在此執行 (例如初始化選單)
        if (typeof callback === 'function') {
            callback();
        }

    } catch (error) {
        console.error(`Component load error (${filePath}):`, error);
        // 開發階段可顯示錯誤訊息，上線後可註解掉
        // element.innerHTML = '<p style="color:red; padding:10px;">載入失敗</p>';
    }
};

/* =========================================
   2. Mobile Menu (手機版選單)
   ========================================= */
function initMobileMenu() {
    // console.log("Header loaded, initializing mobile menu...");

    const triggerBtn = document.getElementById('mobile-menu-trigger');
    const closeBtn = document.getElementById('mobile-menu-close');
    const menuOverlay = document.getElementById('mobile-menu');
    
    // 1. 打開選單
    if (triggerBtn && menuOverlay) {
        triggerBtn.addEventListener('click', () => {
            menuOverlay.classList.add('is-active');
            document.body.style.overflow = 'hidden'; // 鎖定背景捲動
            document.body.classList.add('mobile-menu-open');
        });
    }

    // 2. 關閉選單
    if (closeBtn && menuOverlay) {
        closeBtn.addEventListener('click', () => {
            menuOverlay.classList.remove('is-active');
            document.body.style.overflow = ''; // 解鎖背景
            document.body.classList.remove('mobile-menu-open');
        });
    }

    // 3. 手風琴效果 (Accordion)
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const parent = this.parentElement; // li.mobile-nav-item
            const content = this.nextElementSibling; // ul.accordion-content

            // 切換 active class
            parent.classList.toggle('open');

            // 計算高度做動畫
            if (parent.classList.contains('open')) {
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                content.style.maxHeight = "0px";
            }
        });
    });

    // 4. 手機版語言切換下拉
    const langBtn = document.querySelector('.btn-lang-mobile');
    if (langBtn) {
        langBtn.addEventListener('click', function() {
            this.closest('.mobile-lang-dropdown').classList.toggle('open');
        });
    }

    // 5. 首頁透明 Header 滾動切換（僅桌面版 992px+）
    initTransparentHeader();
}

function initTransparentHeader() {
    if (!document.body.classList.contains('page-home')) return;

    const header = document.querySelector('.site-header');
    if (!header || window.innerWidth < 992) return;

    const toggleHeader = () => {
        if (window.scrollY > 50) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }
    };

    window.addEventListener('scroll', toggleHeader);
    toggleHeader(); // 初始狀態
}

/* =========================================
   3. Go Top Button (回到頂部)
   ========================================= */
function initGoTopButton() {
    // 由於 Footer 是動態載入，我們改用事件委派監聽點擊
    // 但 Scroll 監聯必須掛在 window 上

    let goTopBtn = null;

    // 捲動監聽
    window.addEventListener('scroll', () => {
        // 嘗試抓取按鈕 (快取以提升效能，若尚未載入則重新抓取)
        if (!goTopBtn) {
            goTopBtn = document.getElementById('goTopBtn');
        }

        if (goTopBtn) {
            // 邏輯: 超過 300px 顯示
            if (window.scrollY > 300) {
                goTopBtn.classList.add('show');
            } else {
                goTopBtn.classList.remove('show');
            }
        }

        // 浮動按鈕碰到 Footer 時停住（推移計算）
        updateFooterPush();
    });

    // 點擊監聽 (委派給 document，確保動態生成的按鈕也能觸發)
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('#goTopBtn'); // 點擊目標或是其子元素
        if (btn) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    });
}

/* =========================================
   4. Footer Push (浮動按鈕碰 Footer 停住)
   透過 CSS 變數 --footer-push 統一推移所有浮動按鈕
   ========================================= */
function updateFooterPush() {
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;

    // PC 版不推移，維持原本固定位置
    if (isDesktop) {
        document.documentElement.style.setProperty('--footer-push', '0px');
        return;
    }

    const footer = document.querySelector('.site-footer');
    if (!footer) return;

    const footerTop = footer.getBoundingClientRect().top;
    const viewportH = window.innerHeight;
    const goTopBase = 20; // 手機版 Go Top bottom: 20px
    const offset = 100;   // 手機版再往下 100px 才開始推移

    const pushAmount = Math.max(0, (viewportH - goTopBase) - footerTop - offset);

    document.documentElement.style.setProperty('--footer-push', pushAmount + 'px');
}

/* =========================================
   5. Chat Panel (線上客服浮動面板)
   頁面若無 .floating-chat-btn 元素則自動跳過
   ========================================= */
function initChatPanel() {
    const chatBtn = document.querySelector('.floating-chat-btn');
    const chatPanel = document.getElementById('chatPanel');
    const chatOverlay = document.getElementById('chatOverlay');
    if (!chatBtn || !chatPanel) return; // Guard: 該頁面沒有此功能則跳過

    // 開啟面板
    function openPanel() {
        chatPanel.classList.add('is-active');
        chatBtn.classList.add('is-active');
        if (chatOverlay) chatOverlay.classList.add('is-active');
        chatBtn.setAttribute('aria-expanded', 'true');
    }

    // 關閉面板
    function closePanel() {
        chatPanel.classList.remove('is-active');
        chatBtn.classList.remove('is-active');
        if (chatOverlay) chatOverlay.classList.remove('is-active');
        chatBtn.setAttribute('aria-expanded', 'false');
    }

    // 切換面板
    function togglePanel() {
        if (chatPanel.classList.contains('is-active')) {
            closePanel();
        } else {
            openPanel();
        }
    }

    // 1. 按鈕點擊 → 切換
    chatBtn.addEventListener('click', (e) => {
        e.preventDefault();
        togglePanel();
    });

    // 2. 點擊 overlay → 關閉
    if (chatOverlay) {
        chatOverlay.addEventListener('click', () => {
            closePanel();
        });
    }

    // 3. 點擊面板外部 → 關閉（桌面版無 overlay 時使用）
    document.addEventListener('click', (e) => {
        if (!chatPanel.classList.contains('is-active')) return;
        const isInsidePanel = chatPanel.contains(e.target);
        const isButton = chatBtn.contains(e.target);
        const isOverlay = chatOverlay && chatOverlay.contains(e.target);
        if (!isInsidePanel && !isButton && !isOverlay) {
            closePanel();
        }
    });

    // 3. ESC 鍵 → 關閉
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && chatPanel.classList.contains('is-active')) {
            closePanel();
            chatBtn.focus();
        }
    });
}

/* =========================================
   6. Form Validation (表單驗證)
   頁面若無 form[novalidate] 則自動跳過
   ========================================= */
function initFormValidation() {
    const forms = document.querySelectorAll('form[novalidate]');
    if (!forms.length) return;

    forms.forEach(form => {
        // 送出時驗證
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // 目前無後端，先攔截
            let isValid = true;

            // 檢查所有 required 欄位
            const fields = form.querySelectorAll('[required]');
            fields.forEach(field => {
                if (!validateField(field)) {
                    isValid = false;
                }
            });

            if (!isValid) {
                // 滾動到第一個錯誤欄位
                const firstError = form.querySelector('.is-invalid');
                if (firstError) {
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    firstError.focus();
                }
                return;
            }

            // ✅ 驗證通過 → 顯示成功彈窗
            showFormSuccessModal(form);
        });

        // 輸入時即時清除錯誤
        form.addEventListener('input', (e) => {
            const field = e.target;
            if (field.classList.contains('is-invalid')) {
                validateField(field);
            }
        });

        // select 改變時清除錯誤
        form.addEventListener('change', (e) => {
            const field = e.target;
            if (field.classList.contains('is-invalid')) {
                validateField(field);
            }
        });
    });

    function validateField(field) {
        const wrap = field.closest('.form-input-wrap');
        const errorMsg = wrap ? wrap.querySelector('.error-msg') : null;
        const value = field.value.trim();

        // 必填檢查
        if (field.hasAttribute('required') && !value) {
            setError(field, errorMsg);
            return false;
        }

        // Email 格式檢查
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                setError(field, errorMsg, '請輸入有效的 Email 格式');
                return false;
            }
        }

        // 通過驗證
        clearError(field, errorMsg);
        return true;
    }

    function setError(field, errorMsg, customText) {
        field.classList.add('is-invalid');
        if (errorMsg) {
            errorMsg.textContent = customText || errorMsg.dataset.error || '此欄位為必填';
            errorMsg.classList.add('is-visible');
        }
    }

    function clearError(field, errorMsg) {
        field.classList.remove('is-invalid');
        if (errorMsg) {
            errorMsg.textContent = '';
            errorMsg.classList.remove('is-visible');
        }
    }

    // 成功彈窗
    function showFormSuccessModal(form) {
        const modal = document.getElementById('formSuccessModal');
        if (!modal) return;

        // 填入使用者 Email
        const emailField = form.querySelector('input[type="email"]');
        const emailDisplay = document.getElementById('modalUserEmail');
        if (emailField && emailDisplay) {
            const emailVal = emailField.value.trim();
            emailDisplay.textContent = emailVal;
            emailDisplay.href = 'mailto:' + emailVal;
        }

        // 顯示 modal
        modal.classList.add('is-active');
        document.body.style.overflow = 'hidden';

        // 關閉按鈕
        const closeBtn = modal.querySelector('.form-modal__close');
        const okBtn = modal.querySelector('.form-modal__ok');

        function closeModal() {
            modal.classList.remove('is-active');
            document.body.style.overflow = '';
            form.reset(); // 清空表單
        }

        if (closeBtn) closeBtn.addEventListener('click', closeModal, { once: true });
        if (okBtn) okBtn.addEventListener('click', closeModal, { once: true });

        // 點 overlay 關閉
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        }, { once: true });

        // ESC 關閉
        document.addEventListener('keydown', function escHandler(e) {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', escHandler);
            }
        });
    }
}

/* =========================================
   7. Simple Slider (DIY 輪播圖)
   ========================================= */
function initSimpleSlider(sliderId) {
    const sliderRoot = document.getElementById(sliderId);
    if (!sliderRoot) return; // 該頁面沒有此輪播圖則跳過

    const track = sliderRoot.querySelector('.slider-track');
    if (!track) return;

    const slides = Array.from(track.children);
    const nextBtn = sliderRoot.querySelector('.next-btn');
    const prevBtn = sliderRoot.querySelector('.prev-btn');
    const dotsNav = sliderRoot.querySelector('.slider-dots');
    const dots = dotsNav ? Array.from(dotsNav.children) : [];

    if (slides.length === 0) return;

    let currentIndex = 0;
    let autoPlayInterval;

    // 計算寬度
    const getSlideWidth = () => slides[0].getBoundingClientRect().width;

    // 移動邏輯
    const moveToSlide = (index) => {
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;

        currentIndex = index;
        const width = getSlideWidth();
        const amountToMove = -(width * currentIndex);
        track.style.transform = `translateX(${amountToMove}px)`;

        // 更新圓點
        if (dots.length > 0) {
            dots.forEach(d => d.classList.remove('active'));
            if (dots[currentIndex]) {
                dots[currentIndex].classList.add('active');
            }
        }
    };

    // 事件綁定
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            moveToSlide(currentIndex + 1);
            resetAutoPlay();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            moveToSlide(currentIndex - 1);
            resetAutoPlay();
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            moveToSlide(index);
            resetAutoPlay();
        });
    });

    // Touch swipe 支援
    let touchStartX = 0;
    let touchEndX = 0;
    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 40) {
            moveToSlide(diff > 0 ? currentIndex + 1 : currentIndex - 1);
            resetAutoPlay();
        }
    }, { passive: true });

    // 自動播放控制
    const startAutoPlay = () => {
        autoPlayInterval = setInterval(() => {
            moveToSlide(currentIndex + 1);
        }, 3000);
    };

    const resetAutoPlay = () => {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    };

    // 啟動自動播放
    startAutoPlay();

    // RWD 視窗縮放處理
    window.addEventListener('resize', () => {
        const width = getSlideWidth();
        track.style.transition = 'none'; // 暫時移除動畫避免閃爍
        track.style.transform = `translateX(${-width * currentIndex}px)`;
        // 恢復動畫
        setTimeout(() => track.style.transition = 'transform 0.5s ease-in-out', 50);
    });
}

/* =========================================
   8. Production Slider (生產設備 - 智慧型 RWD 輪播)
   ========================================= */
function initProductionSlider() {
    const track = document.getElementById('productionTrack');
    const wrapper = document.getElementById('production-slider');
    const dotsContainer = document.querySelector('.production-dots');
    
    // 如果頁面上沒有這個模組，直接結束，避免報錯
    if (!track || !wrapper || !dotsContainer) return;

    const prevBtn = wrapper.querySelector('.prev-btn');
    const nextBtn = wrapper.querySelector('.next-btn');
    const cards = track.querySelectorAll('.production-card');
    
    // 動態產生分頁點
    const generateDots = () => {
        const isDesktop = window.matchMedia("(min-width: 992px)").matches;
        // 電腦版一次顯示 3 張，手機版 1 張，計算總頁數
        const itemsPerPage = isDesktop ? 3 : 1;
        const pageCount = Math.ceil(cards.length / itemsPerPage);

        dotsContainer.innerHTML = '';

        for (let i = 0; i < pageCount; i++) {
            const dot = document.createElement('span');
            dot.classList.add('dot-drop');
            if (i === 0) dot.classList.add('active');

            dot.addEventListener('click', () => {
                const maxScroll = track.scrollWidth - track.clientWidth;
                const scrollTarget = pageCount > 1 ? maxScroll * (i / (pageCount - 1)) : 0;
                track.scrollTo({ left: scrollTarget, behavior: 'smooth' });
            });

            dotsContainer.appendChild(dot);
        }
        updateActiveDot();
    };

    // 更新目前亮燈的點（用 scroll 比例計算）
    const updateActiveDot = () => {
        const dots = Array.from(dotsContainer.children);
        if (dots.length <= 1) return;

        const maxScroll = track.scrollWidth - track.clientWidth;
        if (maxScroll <= 0) return;

        const fraction = track.scrollLeft / maxScroll;
        let pageIndex = Math.round(fraction * (dots.length - 1));

        if (pageIndex >= dots.length) pageIndex = dots.length - 1;
        if (pageIndex < 0) pageIndex = 0;

        dots.forEach((d, i) => {
            if (i === pageIndex) d.classList.add('active');
            else d.classList.remove('active');
        });
    };

    // 按鈕控制 (包含循環邏輯)
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const maxScrollLeft = track.scrollWidth - track.clientWidth;
            // 允許 10px 誤差
            if (track.scrollLeft >= maxScrollLeft - 10) {
                track.scrollTo({ left: 0, behavior: 'smooth' }); // 回到開頭
            } else {
                const step = cards[0].offsetWidth + 20;
                track.scrollBy({ left: step, behavior: 'smooth' });
            }
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            const maxScrollLeft = track.scrollWidth - track.clientWidth;
            if (track.scrollLeft <= 10) {
                track.scrollTo({ left: maxScrollLeft, behavior: 'smooth' }); // 跳到最後
            } else {
                const step = cards[0].offsetWidth + 20;
                track.scrollBy({ left: -step, behavior: 'smooth' });
            }
        });
    }

    // 初始化執行
    generateDots();

    // 監聽視窗變動 (防抖動 Debounce)
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            generateDots();
        }, 100);
    });

    // 監聽原生捲動事件來更新圓點
    track.addEventListener('scroll', updateActiveDot);
}

/* =========================================
   Filter Nav Scroll Hint
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
    const filterList = document.querySelector('.filter-list');
    const hint = document.querySelector('.filter-scroll-hint');
    if (!filterList || !hint) return;

    const update = () => {
        const atEnd = filterList.scrollLeft + filterList.clientWidth >= filterList.scrollWidth - 4;
        hint.classList.toggle('hidden', atEnd);
    };

    filterList.addEventListener('scroll', update, { passive: true });
    update();
});