// chatbot-config.js
// =========================================================================
// CẤU HÌNH CHATBOT - KHÔNG CẦN API
// =========================================================================

const CHATBOT_CONFIG = {
    // Không cần API Key - sử dụng chế độ offline
    USE_OPENAI: false,
    MAX_HISTORY: 10
};

// Export ra global
window.CHATBOT_CONFIG = CHATBOT_CONFIG;

console.log('✅ Chatbot config loaded (Offline mode)');