// chatbot-script.js
// =========================================================================
// CHATBOT AI - PHIÊN BẢN OFFLINE (KHÔNG CẦN API)
// =========================================================================

let chatHistory = [];

// === HÀM TOGGLE CHATBOT ===
function toggleChatbot() {
    const window = document.getElementById('chatbot-window');
    if (!window) return;
    
    const isHidden = window.classList.contains('hidden');
    if (isHidden) {
        window.classList.remove('hidden');
        setTimeout(() => {
            const input = document.getElementById('chatbot-input');
            if (input) input.focus();
        }, 300);
    } else {
        window.classList.add('hidden');
    }
}

// === GỬI TIN NHẮN ===
async function sendChatMessage() {
    const input = document.getElementById('chatbot-input');
    if (!input) return;
    
    const message = input.value.trim();
    if (!message) return;
    
    // Hiển thị tin nhắn người dùng
    addChatMessage('user', message);
    input.value = '';
    
    // Hiển thị trạng thái đang nhập
    showTypingIndicator();
    
    // Mô phỏng độ trễ để tạo cảm giác AI đang suy nghĩ
    await new Promise(resolve => setTimeout(resolve, 400 + Math.random() * 600));
    
    // Lấy phản hồi
    const response = getSmartResponse(message);
    
    hideTypingIndicator();
    addChatMessage('bot', response);
    
    // Lưu lịch sử
    chatHistory.push(
        { role: 'user', content: message },
        { role: 'assistant', content: response }
    );
    if (chatHistory.length > 20) {
        chatHistory = chatHistory.slice(-20);
    }
}

// === HÀM TRẢ LỜI THÔNG MINH ===
function getSmartResponse(message) {
    const msg = message.toLowerCase().trim();
    
    // ===== PHÂN LOẠI RÁC =====
    // Rác tái chế
    if (msg.includes('chai nhựa') || msg.includes('lon') || msg.includes('giấy') || 
        msg.includes('thủy tinh') || msg.includes('nhựa') || msg.includes('carton') ||
        msg.includes('chai') || msg.includes('vỏ') || msg.includes('hộp') ||
        msg.includes('bìa') || msg.includes('sách') || msg.includes('báo') ||
        msg.includes('kim loại') || msg.includes('nhôm') || msg.includes('tái chế')) {
        return `♻️ RÁC TÁI CHẾ - Hướng dẫn chi tiết:

📌 Các loại rác tái chế:
• Chai nhựa, lon nước ngọt, hộp nhựa
• Giấy, bìa carton, sách báo cũ
• Thủy tinh (chai lọ), kim loại (sắt, nhôm)
• Túi nilon sạch, vải cũ

✅ Cách xử lý đúng cách:
1. Rửa sạch để loại bỏ thức ăn/nước thừa
2. Ép xẹp chai nhựa để tiết kiệm diện tích
3. Phân loại theo nhóm: giấy, nhựa, kim loại, thủy tinh
4. Bỏ vào thùng màu vàng hoặc xanh dương

💡 Lợi ích: 
• Bảo vệ môi trường
• Tiết kiệm tài nguyên
• +30 Điểm Xanh cho mỗi lần phân loại đúng!`;
    }
    
    // Rác hữu cơ
    if (msg.includes('thức ăn') || msg.includes('rau') || msg.includes('củ') || 
        msg.includes('vỏ trái cây') || msg.includes('bã cà phê') || msg.includes('hoa quả') ||
        msg.includes('cơm') || msg.includes('canh') || msg.includes('đồ ăn') ||
        msg.includes('hữu cơ') || msg.includes('vỏ chuối') || msg.includes('vỏ cam') ||
        msg.includes('lá cây') || msg.includes('cỏ') || msg.includes('thực vật')) {
        return `🍂 RÁC HỮU CƠ - Hướng dẫn chi tiết:

📌 Các loại rác hữu cơ:
• Thức ăn thừa, cơm, canh, bún, phở
• Rau củ quả hư hỏng, vỏ trái cây
• Bã cà phê, bã trà, vỏ trứng
• Lá cây, cỏ, cành cây nhỏ

✅ Cách xử lý đúng cách:
1. Đóng kín trong túi nilon (tránh mùi và côn trùng)
2. Không trộn lẫn với rác tái chế
3. Có thể ủ làm phân bón cho cây xanh
4. Bỏ vào thùng màu nâu hoặc xanh lá

💡 Mẹo hữu ích:
• Phân hữu cơ rất tốt cho cây trồng
• Giảm lượng rác thải ra môi trường
• +20 Điểm Xanh cho mỗi lần phân loại đúng!`;
    }
    
    // Rác vô cơ
    if (msg.includes('túi nilon bẩn') || msg.includes('tã') || msg.includes('khăn giấy bẩn') || 
        msg.includes('băng vệ sinh') || msg.includes('khẩu trang') || msg.includes('bỉm') ||
        msg.includes('vô cơ') || msg.includes('giấy vệ sinh') || msg.includes('tã lót') ||
        msg.includes('còn lại') || msg.includes('không tái chế')) {
        return `🗑️ RÁC VÔ CƠ KHÔNG TÁI CHẾ - Hướng dẫn:

📌 Các loại rác vô cơ:
• Túi nilon bẩn, màng bọc thực phẩm
• Tã, bỉm trẻ em, băng vệ sinh
• Khẩu trang y tế đã qua sử dụng
• Giấy vệ sinh, khăn giấy bẩn
• Bông, gạc, băng y tế

✅ Cách xử lý đúng cách:
1. Đóng kín trong túi để đảm bảo vệ sinh
2. Bỏ vào thùng rác sinh hoạt thông thường
3. Không tái sử dụng hoặc tái chế
4. Để đúng nơi quy định

⚠️ Lưu ý:
• Đây là loại rác khó xử lý
• Cần xử lý đúng cách để bảo vệ sức khỏe
• +10 Điểm Xanh cho mỗi lần phân loại đúng!`;
    }
    
    // ===== ĐIỂM XANH =====
    if (msg.includes('điểm xanh') || msg.includes('điểm thưởng') || msg.includes('tích điểm') ||
        msg.includes('green') || msg.includes('đổi thưởng') || msg.includes('quà') ||
        msg.includes('voucher') || msg.includes('cây xanh')) {
        return `🌿 HỆ THỐNG ĐIỂM XANH - Cách tích lũy và đổi thưởng:

📊 Cách tích lũy Điểm Xanh:
• ♻️ Rác tái chế: +30 điểm mỗi lần
• 🍂 Rác hữu cơ: +20 điểm mỗi lần  
• 🗑️ Rác vô cơ: +10 điểm mỗi lần
• 🚛 Hoàn thành đơn thu gom: +15 điểm
• 🌟 Đề cử "Công dân xanh xuất sắc": +50 điểm

🎁 Đổi thưởng hấp dẫn:
• 🛍️ Voucher 50.000đ: 50 điểm
• 🌱 Cây xanh mini: 100 điểm
• 🏢 Giảm 100.000đ phí QLCC: 150 điểm
• 🔧 Bộ dụng cụ tái chế: 200 điểm
• 🎁 Gói quà bảo vệ môi trường: 300 điểm

📱 Cách kiểm tra và đổi thưởng:
1. Đăng nhập tài khoản
2. Vào "Quản lý ví" 
3. Chọn "Xem điểm xanh"
4. Nhấn "Đổi thưởng" với phần quà mong muốn

💡 Mẹo: Hãy tích cực phân loại rác để tích lũy nhiều điểm!`;
    }
    
    // ===== HƯỚNG DẪN ĐĂNG NHẬP =====
    if (msg.includes('đăng nhập') || msg.includes('login') || msg.includes('tài khoản') ||
        msg.includes('đăng ký') || msg.includes('register') || msg.includes('quên mật khẩu')) {
        return `🔐 HƯỚNG DẪN ĐĂNG NHẬP/ĐĂNG KÝ:

📋 Đăng nhập với tài khoản có sẵn:
• 👑 Admin: admin / 123
• 👔 Quản lý: quanlydoi / 123
• 🧑‍💼 Nhân viên: nhanvien1-10 / 123
• 🏠 Cư dân: cudan1-30 / 123

📝 Đăng ký tài khoản mới (Cư dân):
1. Chọn tab "Đăng Ký Cư Dân"
2. Điền đầy đủ thông tin:
   - Họ và tên
   - Tên đăng nhập (tự đặt)
   - Mật khẩu (tự đặt)
   - Tòa nhà (Block) và số phòng
   - Số dư ví ban đầu (tối thiểu 500.000đ)
3. Nhấn "Xác Nhận Đăng Ký Mới"

🔑 Lưu ý:
• Mật khẩu mặc định cho tài khoản mới: 123
• Có thể đổi mật khẩu sau khi đăng nhập
• Sau khi đăng ký, có thể đăng nhập ngay

💡 Quên mật khẩu? Liên hệ Admin để được hỗ trợ!`;
    }
    
    // ===== QUY TRÌNH THU GOM =====
    if (msg.includes('báo cáo') || msg.includes('thu gom') || msg.includes('rác') ||
        msg.includes('gom') || msg.includes('vận chuyển') || msg.includes('quy trình') ||
        msg.includes('cách') && msg.includes('gửi')) {
        return `📋 QUY TRÌNH THU GOM RÁC TẠI NHÀ:

📌 Các bước thực hiện (dành cho Cư dân):
1. 🔐 Đăng nhập với tài khoản Cư dân
2. 🏠 Phân loại rác tại nhà theo 3 nhóm:
   - ♻️ Rác tái chế (chai nhựa, giấy, lon)
   - 🍂 Rác hữu cơ (thức ăn thừa, rau củ)
   - 🗑️ Rác vô cơ (túi bẩn, tã, bỉm)
3. 📱 Chọn loại rác trên hệ thống
4. 📤 Nhấn "Gửi Yêu Cầu Thu Gom Tận Nhà"
5. 🚛 Nhân viên sẽ đến thu gom trong ngày

🕐 Lịch thu gom:
• Hàng tuần từ Thứ 2 - Thứ 6
• 8h00 - 17h00 hàng ngày
• Cuối tuần: Theo yêu cầu đặc biệt

🎁 Phần thưởng:
• Nhận Điểm Xanh sau mỗi lần báo cáo
• Tích lũy để đổi quà hấp dẫn
• Góp phần bảo vệ môi trường

⚠️ Lưu ý: 
• Nếu không báo cáo trong tuần sẽ bị phạt 500.000đ
• Hãy phân loại rác đúng cách để nhận nhiều điểm!`;
    }
    
    // ===== THỐNG KÊ / DASHBOARD =====
    if (msg.includes('thống kê') || msg.includes('dashboard') || msg.includes('báo cáo') && msg.includes('admin') ||
        msg.includes('analytics') || msg.includes('số liệu')) {
        return `📊 THỐNG KÊ HỆ THỐNG (Dành cho Admin/Quản lý):

📈 Các chỉ số quan trọng:
• 📦 Tổng rác thu gom: Theo dõi kg rác
• ♻️ Tỉ lệ tái chế: % rác được tái chế
• 🏠 Hộ dân tham gia: Số lượng cư dân
• 🌿 Tổng Điểm Xanh: Toàn hệ thống

📊 Biểu đồ phân tích:
1. Lượng rác theo loại
2. Xu hướng thu gom theo tuần
3. Top cư dân tích cực

👨‍💼 Quyền hạn:
• Admin: Xem toàn bộ dữ liệu
• Quản lý đội: Xem báo cáo thu gom
• Nhân viên: Xem lộ trình của mình

💡 Để xem chi tiết, đăng nhập với vai trò Admin!`;
    }
    
    // ===== HỆ THỐNG / GIỚI THIỆU =====
    if (msg.includes('hệ thống') || msg.includes('giới thiệu') || msg.includes('là gì') ||
        msg.includes('tính năng') || msg.includes('chức năng') || msg.includes('thông tin')) {
        return `🌱 HỆ THỐNG QUẢN LÝ RÁC THẢI XANH

🏢 Giới thiệu:
Đây là hệ thống quản lý thu gom và tái chế rác thải đô thị thông minh, giúp kết nối cư dân, nhân viên và quản lý trong một nền tảng duy nhất.

👥 Đối tượng sử dụng:

🏠 Cư dân:
• Phân loại rác tại nhà theo 3 nhóm
• Gửi yêu cầu thu gom tận nhà
• Nhận Điểm Xanh và đổi thưởng
• Gửi phản ánh/khiếu nại

🧑‍💼 Nhân viên thu gom:
• Nhận lộ trình thu gom tối ưu
• Xác nhận hoàn thành đơn
• Nhận thù lao và Điểm Xanh

👔 Quản lý đội:
• Phân công công việc cho nhân viên
• Theo dõi tiến độ thu gom
• Quản lý nhân sự

👑 Admin:
• Quản lý toàn bộ tài khoản
• Xử lý khiếu nại từ cư dân
• Xem thống kê và báo cáo

💚 Sứ mệnh: Chung tay bảo vệ môi trường, xây dựng đô thị xanh - sạch - đẹp!`;
    }
    
    // ===== CHÀO HỎI =====
    if (msg.match(/^(chào|xin chào|hi|hello|chào bạn|hey|ôi|alo|hí|ê|ồ|wow|oh|yeah|ok|oki)/)) {
        const greetings = [
            `Xin chào! 👋 Tôi là trợ lý AI của Hệ thống Rác thải Xanh.

Tôi có thể giúp bạn:
• ♻️ Phân loại rác thải đúng cách
• 📱 Hướng dẫn sử dụng hệ thống
• 🌿 Giải thích về điểm xanh
• 🌍 Tư vấn bảo vệ môi trường

💡 Ví dụ: "Chai nhựa bỏ vào đâu?"

Hãy hỏi tôi bất cứ điều gì! 😊`,
            `Chào bạn! 👋 Rất vui được gặp bạn!

Tôi là trợ lý AI chuyên về phân loại và quản lý rác thải. Hãy thử hỏi tôi:
• "Rác hữu cơ là gì?"
• "Làm sao để có Điểm Xanh?"
• "Quy trình thu gom rác như thế nào?"

Tôi sẽ giúp bạn mọi thắc mắc! 💚`
        ];
        return greetings[Math.floor(Math.random() * greetings.length)];
    }
    
    // ===== CẢM ƠN =====
    if (msg.includes('cảm ơn') || msg.includes('thank') || msg.includes('thanks') ||
        msg.includes('tuyệt') || msg.includes('hay') || msg.includes('giỏi')) {
        return `😊 Cảm ơn bạn! Rất vui được giúp đỡ bạn.

Hãy tiếp tục phân loại rác và bảo vệ môi trường nhé! 💚

Nếu có thắc mắc gì thêm, đừng ngần ngại hỏi tôi nhé! 🌿`;
    }
    
    // ===== HẸN GIỜ =====
    if (msg.includes('mấy giờ') || msg.includes('giờ') || msg.includes('thời gian') ||
        msg.includes('hôm nay') || msg.includes('ngày mai')) {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const date = now.toLocaleDateString('vi-VN');
        return `🕐 Thời gian hiện tại: ${hours}:${minutes} - ${date}

📅 Lịch thu gom:
• Hàng tuần từ Thứ 2 - Thứ 6
• 8h00 - 17h00 hàng ngày
• Nghỉ: Chủ Nhật

⏰ Nếu bạn gửi yêu cầu sau 17h, nhân viên sẽ đến vào ngày hôm sau!`;
    }
    
    // ===== MẶC ĐỊNH - GỢI Ý =====
    return `❓ Tôi chưa hiểu rõ câu hỏi của bạn. 

Tôi có thể giúp bạn với các chủ đề sau:

• ♻️ Phân loại rác (ví dụ: "chai nhựa bỏ vào đâu?")
• 🌿 Điểm Xanh và đổi thưởng
• 📱 Hướng dẫn sử dụng hệ thống
• 📋 Quy trình thu gom rác
• 🌱 Giới thiệu về hệ thống
• 🔐 Đăng nhập/Đăng ký
• 📊 Thống kê báo cáo

Vui lòng hỏi cụ thể hơn để tôi tư vấn tốt nhất! 😊

💡 Gợi ý: Hãy thử hỏi "Rác tái chế gồm những gì?"`;
}

// === UI HELPER FUNCTIONS ===
function addChatMessage(type, content) {
    const container = document.getElementById('chatbot-messages');
    if (!container) return;
    
    const div = document.createElement('div');
    div.className = `chat-message ${type}`;
    
    // Xử lý xuống dòng và định dạng
    let formattedContent = content
        .replace(/\n/g, '<br>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/• /g, '• ');
    
    div.innerHTML = `
        <div class="message-content">
            ${type === 'bot' ? '<i class="fa-solid fa-robot" style="margin-right: 8px; color: #00b894;"></i>' : ''}
            ${formattedContent}
        </div>
    `;
    
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}

function showTypingIndicator() {
    const container = document.getElementById('chatbot-messages');
    if (!container) return;
    
    // Xóa indicator cũ nếu có
    const oldIndicator = document.getElementById('typing-indicator');
    if (oldIndicator) oldIndicator.remove();
    
    const div = document.createElement('div');
    div.id = 'typing-indicator';
    div.className = 'chat-message bot';
    div.innerHTML = `
        <div class="message-content">
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}

function hideTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) indicator.remove();
}

// === EXPORT GLOBAL ===
window.toggleChatbot = toggleChatbot;
window.sendChatMessage = sendChatMessage;