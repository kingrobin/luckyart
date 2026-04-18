<button type="button" class="floating-chat-btn" aria-label="線上客服" aria-expanded="false" aria-controls="chatPanel">
    <span class="floating-chat-btn__icon floating-chat-btn__icon--chat">
        <img src="assets/img/icons/icon-customer-service.svg" alt="" width="28" height="28">
    </span>
    <span class="floating-chat-btn__icon floating-chat-btn__icon--close">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
    </span>
    <span class="chat-label">線上客服</span>
</button>

<div id="chatOverlay" class="chat-panel-overlay"></div>
<div id="chatPanel" class="chat-panel" role="dialog" aria-label="線上客服面板">
    <div class="chat-panel__body">
        <h3 class="chat-panel__title">線上客服</h3>
        <p class="chat-panel__subtitle">真人客服時間</p>
        <p class="chat-panel__hours-day">周一至周五</p>
        <p class="chat-panel__hours-time">8:00~12:00 / 13:00~17:00</p>

        <div class="chat-panel__channels">
            <!-- LINE -->
            <a href="https://page.line.me/612romev?openQrModal=true" target="_blank" rel="noopener" class="chat-panel__channel">
                <div class="chat-panel__brand-icon chat-panel__brand-icon--line">
                    <svg viewBox="0 0 24 24" fill="#fff"><path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/></svg>
                </div>
                <p class="chat-panel__channel-label">加入LINE好友<br>聯繫我們</p>
                <div class="chat-panel__qr">
                    <img src="assets/img/contact/qrcode-line.png" alt="LINE QR Code" width="140" height="140">
                </div>
            </a>
            <!-- Facebook Messenger -->
            <a href="https://m.me/LuckyartCrayon" target="_blank" rel="noopener" class="chat-panel__channel">
                <div class="chat-panel__brand-icon chat-panel__brand-icon--messenger">
                    <svg viewBox="0 0 24 24" fill="#fff"><path d="M12 0C5.373 0 0 4.975 0 11.111c0 3.497 1.745 6.616 4.472 8.652V24l4.086-2.242c1.09.301 2.246.464 3.442.464 6.627 0 12-4.974 12-11.111C24 4.975 18.627 0 12 0zm1.193 14.963l-3.056-3.26-5.963 3.26L10.733 8.2l3.13 3.26 5.889-3.26-6.559 6.763z"/></svg>
                </div>
                <p class="chat-panel__channel-label">使用臉書<br>聯繫我們</p>
                <div class="chat-panel__qr">
                    <img src="assets/img/contact/qrcode-messenger.png" alt="Facebook Messenger QR Code" width="140" height="140">
                </div>
            </a>
        </div>
    </div>
</div>
