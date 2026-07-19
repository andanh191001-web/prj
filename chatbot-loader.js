// chatbot-loader.js
// =========================================================================
// CHATBOT LOADER - TỰ ĐỘNG LOAD VÀ KHỞI TẠO CHATBOT
// =========================================================================

(function() {
    'use strict';
    
    console.log('🤖 Đang tải Chatbot (Offline mode)...');
    
    // Kiểm tra xem chatbot đã được tải chưa
    if (document.getElementById('chatbot-container')) {
        console.log('ℹ️ Chatbot đã tồn tại, bỏ qua loader');
        return;
    }
    
    // Load CSS
    function loadCSS() {
        if (document.querySelector('link[href="chatbot-style.css"]')) return;
        
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'chatbot-style.css';
        document.head.appendChild(link);
        console.log('✅ Loaded chatbot CSS');
    }
    
    // Load Config
    function loadConfig() {
        return new Promise((resolve) => {
            if (document.querySelector('script[src="chatbot-config.js"]')) {
                resolve();
                return;
            }
            
            const script = document.createElement('script');
            script.src = 'chatbot-config.js';
            script.onload = () => {
                console.log('✅ Loaded chatbot config');
                resolve();
            };
            script.onerror = () => {
                console.warn('⚠️ Không tìm thấy chatbot-config.js, dùng fallback');
                window.CHATBOT_CONFIG = { USE_OPENAI: false, MAX_HISTORY: 10 };
                resolve();
            };
            document.head.appendChild(script);
        });
    }
    
    // Load Main Script
    function loadMainScript() {
        return new Promise((resolve, reject) => {
            if (document.querySelector('script[src="chatbot-script.js"]')) {
                resolve();
                return;
            }
            
            const script = document.createElement('script');
            script.src = 'chatbot-script.js';
            script.onload = () => {
                console.log('✅ Loaded chatbot script');
                resolve();
            };
            script.onerror = () => {
                console.error('❌ Failed to load chatbot script');
                reject(new Error('Không thể load chatbot-script.js'));
            };
            document.head.appendChild(script);
        });
    }
    
    // Tạo container HTML
    function createContainer() {
        if (document.getElementById('chatbot-container')) return;
        
        const container = document.createElement('div');
        container.id = 'chatbot-container';
        container.innerHTML = `
            <div class="chatbot-toggle" id="chatbot-toggle-btn">
                <i class="fa-solid fa-robot"></i>
                <span class="chatbot-badge">AI</span>
            </div>
            <div id="chatbot-window" class="chatbot-window hidden">
                <div class="chatbot-header">
                    <div class="chatbot-header-info">
                        <i class="fa-solid fa-robot"></i>
                        <div>
                            <strong>Trợ lý AI Xanh</strong>
                            <span class="chatbot-status" style="font-size: 0.7rem; opacity: 0.7;">🟢 Online</span>
                        </div>
                    </div>
                    <button id="chatbot-close-btn" style="
                        background: none; border: none; color: white; 
                        font-size: 1.2rem; cursor: pointer;
                    ">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
                <div class="chatbot-messages" id="chatbot-messages">
                    <div class="chat-message bot">
                        <div class="message-content">
                            <i class="fa-solid fa-robot" style="margin-right: 8px; color: #00b894;"></i>
                            Xin chào! 👋 Tôi là trợ lý AI của Hệ thống Rác thải Xanh.<br><br>
                            Tôi có thể giúp bạn:
                            <ul>
                                <li>♻️ Phân loại rác thải đúng cách</li>
                                <li>🌿 Hướng dẫn về Điểm Xanh</li>
                                <li>📱 Hướng dẫn sử dụng hệ thống</li>
                                <li>🌍 Tư vấn bảo vệ môi trường</li>
                            </ul>
                            <br>
                            <em>Hãy hỏi tôi bất cứ điều gì! 😊</em>
                        </div>
                    </div>
                </div>
                <div class="chatbot-input-area">
                    <input type="text" id="chatbot-input" placeholder="Nhập câu hỏi của bạn...">
                    <button id="chatbot-send-btn">
                        <i class="fa-solid fa-paper-plane"></i>
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(container);
        
        // Gán sự kiện
        document.getElementById('chatbot-toggle-btn').addEventListener('click', toggleChatbot);
        document.getElementById('chatbot-close-btn').addEventListener('click', toggleChatbot);
        document.getElementById('chatbot-send-btn').addEventListener('click', sendChatMessage);
        document.getElementById('chatbot-input').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') sendChatMessage();
        });
    }
    
    // Khởi tạo
    async function init() {
        try {
            // Tạo container HTML
            createContainer();
            
            // Load CSS
            loadCSS();
            
            // Load Config
            await loadConfig();
            
            // Load Main Script
            await loadMainScript();
            
            // Kích hoạt sau khi load xong
            setTimeout(() => {
                const input = document.getElementById('chatbot-input');
                if (input) input.disabled = false;
                console.log('✅ Chatbot đã sẵn sàng! (Offline mode)');
            }, 300);
            
        } catch (error) {
            console.error('❌ Lỗi khi tải chatbot:', error);
        }
    }
    
    // Chạy khi DOM đã sẵn sàng
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();