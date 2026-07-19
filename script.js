// =========================================================================
// KHỞI TẠO DỮ LIỆU VỚI ĐIỂM XANH
// =========================================================================

// Hàm tạo dữ liệu mặc định
function createDefaultData() {
    const defaultUsers = [
        { 
            username: "admin", 
            password: "123", 
            fullname: "Quản Trị Viên Tối Cao", 
            role: "admin", 
            bankBalance: 99999999,
            greenPoints: 0,
            block: "Hệ thống",
            room: "001",
            hasReportedThisWeek: false,
            goodYearsCount: 0
        },
        { 
            username: "quanlydoi", 
            password: "123", 
            fullname: "Trưởng Đội Thu Gom", 
            role: "collector_manager", 
            bankBalance: 5000000,
            greenPoints: 0,
            block: "Văn phòng",
            room: "A01",
            hasReportedThisWeek: false,
            goodYearsCount: 0
        }
    ];

    // Tạo 10 nhân viên thu gom
    const staffNames = [
        { name: "Nguyễn Văn Thu", id: "NV01" },
        { name: "Trần Văn Gom", id: "NV02" },
        { name: "Lê Thị Sạch", id: "NV03" },
        { name: "Phạm Văn Xanh", id: "NV04" },
        { name: "Hoàng Thị Tái Chế", id: "NV05" },
        { name: "Đặng Văn Hữu Cơ", id: "NV06" },
        { name: "Bùi Thị Phân Loại", id: "NV07" },
        { name: "Ngô Văn Rác", id: "NV08" },
        { name: "Dương Thị Vệ Sinh", id: "NV09" },
        { name: "Vũ Văn Môi Trường", id: "NV10" }
    ];

    staffNames.forEach((staff, index) => {
        defaultUsers.push({
            username: `nhanvien${index + 1}`,
            password: "123",
            fullname: `${staff.name} (Nhân Viên ${index + 1})`,
            role: "collector_staff",
            bankBalance: 2000000,
            greenPoints: 0,
            block: "Nhân viên",
            room: `S${String(index + 1).padStart(2, '0')}`,
            hasReportedThisWeek: false,
            goodYearsCount: 0,
            staffId: staff.id
        });
    });

    // Tạo 30 tài khoản cư dân
    for (let i = 1; i <= 30; i++) {
        defaultUsers.push({
            username: `cudan${i}`,
            password: "123",
            fullname: `Cư Dân Số ${i}`,
            role: "citizen",
            block: "T1",
            room: (100 + i).toString(),
            bankBalance: 1200000,
            greenPoints: Math.floor(Math.random() * 100),
            hasReportedThisWeek: Math.random() < 0.6,
            goodYearsCount: Math.floor(Math.random() * 3)
        });
    }

    return defaultUsers;
}

// Hàm khởi tạo dữ liệu
function initializeData() {
    let usersData = localStorage.getItem('users');
    
    if (!usersData) {
        console.log("🔧 Chưa có dữ liệu, đang khởi tạo...");
        const newData = createDefaultData();
        localStorage.setItem('users', JSON.stringify(newData));
        console.log("✅ Đã khởi tạo dữ liệu mới với " + newData.length + " tài khoản");
        return;
    }
    
    try {
        const users = JSON.parse(usersData);
        let needUpdate = false;
        
        // Kiểm tra và bổ sung greenPoints cho các tài khoản cũ
        users.forEach(u => {
            if (u.greenPoints === undefined) {
                u.greenPoints = u.role === 'citizen' ? Math.floor(Math.random() * 100) : 0;
                needUpdate = true;
            }
        });
        
        // Kiểm tra admin
        if (!users.some(u => u.username === "admin")) {
            users.push({
                username: "admin",
                password: "123",
                fullname: "Quản Trị Viên Tối Cao",
                role: "admin",
                bankBalance: 99999999,
                greenPoints: 0,
                block: "Hệ thống",
                room: "001",
                hasReportedThisWeek: false,
                goodYearsCount: 0
            });
            needUpdate = true;
        }
        
        // Kiểm tra quanlydoi
        if (!users.some(u => u.username === "quanlydoi")) {
            users.push({
                username: "quanlydoi",
                password: "123",
                fullname: "Trưởng Đội Thu Gom",
                role: "collector_manager",
                bankBalance: 5000000,
                greenPoints: 0,
                block: "Văn phòng",
                room: "A01",
                hasReportedThisWeek: false,
                goodYearsCount: 0
            });
            needUpdate = true;
        }
        
        // Kiểm tra và bổ sung nhân viên
        const staffNames = [
            { name: "Nguyễn Văn Thu", id: "NV01" },
            { name: "Trần Văn Gom", id: "NV02" },
            { name: "Lê Thị Sạch", id: "NV03" },
            { name: "Phạm Văn Xanh", id: "NV04" },
            { name: "Hoàng Thị Tái Chế", id: "NV05" },
            { name: "Đặng Văn Hữu Cơ", id: "NV06" },
            { name: "Bùi Thị Phân Loại", id: "NV07" },
            { name: "Ngô Văn Rác", id: "NV08" },
            { name: "Dương Thị Vệ Sinh", id: "NV09" },
            { name: "Vũ Văn Môi Trường", id: "NV10" }
        ];
        
        let addedStaff = 0;
        staffNames.forEach((staff, index) => {
            const username = `nhanvien${index + 1}`;
            if (!users.some(u => u.username === username)) {
                users.push({
                    username: username,
                    password: "123",
                    fullname: `${staff.name} (Nhân Viên ${index + 1})`,
                    role: "collector_staff",
                    bankBalance: 2000000,
                    greenPoints: 0,
                    block: "Nhân viên",
                    room: `S${String(index + 1).padStart(2, '0')}`,
                    hasReportedThisWeek: false,
                    goodYearsCount: 0,
                    staffId: staff.id
                });
                addedStaff++;
                needUpdate = true;
            }
        });
        
        // Kiểm tra cư dân
        let addedCitizens = 0;
        for (let i = 1; i <= 30; i++) {
            const username = `cudan${i}`;
            if (!users.some(u => u.username === username)) {
                users.push({
                    username: username,
                    password: "123",
                    fullname: `Cư Dân Số ${i}`,
                    role: "citizen",
                    block: "T1",
                    room: (100 + i).toString(),
                    bankBalance: 1200000,
                    greenPoints: Math.floor(Math.random() * 100),
                    hasReportedThisWeek: Math.random() < 0.6,
                    goodYearsCount: Math.floor(Math.random() * 3)
                });
                addedCitizens++;
                needUpdate = true;
            }
        }
        
        if (needUpdate) {
            localStorage.setItem('users', JSON.stringify(users));
            console.log("✅ Đã cập nhật dữ liệu thành công");
        } else {
            console.log("✅ Dữ liệu đã đầy đủ");
        }
        
    } catch (e) {
        console.log("⚠️ Dữ liệu bị lỗi, đang tạo lại...");
        const newData = createDefaultData();
        localStorage.setItem('users', JSON.stringify(newData));
        console.log("✅ Đã tạo lại dữ liệu mới");
    }
}

// Khởi tạo dữ liệu
initializeData();

// Khởi tạo các dữ liệu khác
if (!localStorage.getItem('walletHistory')) {
    localStorage.setItem('walletHistory', JSON.stringify([]));
}

if (!localStorage.getItem('pointHistory')) {
    localStorage.setItem('pointHistory', JSON.stringify([]));
}

if (!localStorage.getItem('redeemHistory')) {
    localStorage.setItem('redeemHistory', JSON.stringify([]));
}

if (!localStorage.getItem('reports')) {
    localStorage.setItem('reports', JSON.stringify([]));
}

if (!localStorage.getItem('feedbacks')) {
    localStorage.setItem('feedbacks', JSON.stringify([
        { id: 1001, from: "Cư Dân Số 3", address: "Phòng 103 Tòa T1", content: "Nhân viên gom rác làm rớt nước thải ra hành lang tầng 3 chưa dọn.", date: "06/07/2026 08:30", status: "Chưa xử lý", images: [] }
    ]));
}

if (!localStorage.getItem('notifications')) {
    localStorage.setItem('notifications', JSON.stringify([]));
}

console.log("📋 Danh sách tài khoản hiện có:");
const allUsers = JSON.parse(localStorage.getItem('users'));
const staffUsers = allUsers.filter(u => u.role === 'collector_staff');
const citizenUsers = allUsers.filter(u => u.role === 'citizen');
console.log(`👥 Tổng số tài khoản: ${allUsers.length}`);
console.log(`👤 Admin: 1`);
console.log(`👔 Quản lý: 1`);
console.log(`🧑‍💼 Nhân viên: ${staffUsers.length}`);
console.log(`🏠 Cư dân: ${citizenUsers.length}`);

let currentUser = null;

// =========================================================================
// HỆ THỐNG ĐIỂM XANH (GREEN POINTS)
// =========================================================================

// Hàm cộng điểm xanh cho cư dân
function addGreenPoints(username, points, reason) {
    let users = JSON.parse(localStorage.getItem('users'));
    const userIdx = users.findIndex(u => u.username === username);
    if (userIdx === -1) return;
    
    users[userIdx].greenPoints = (users[userIdx].greenPoints || 0) + points;
    localStorage.setItem('users', JSON.stringify(users));
    
    // Ghi nhận lịch sử điểm
    let pointHistory = JSON.parse(localStorage.getItem('pointHistory')) || [];
    pointHistory.push({
        username: username,
        points: points,
        reason: reason,
        date: new Date().toLocaleString('vi-VN'),
        type: 'plus'
    });
    localStorage.setItem('pointHistory', JSON.stringify(pointHistory));
    
    // Cập nhật currentUser nếu đang đăng nhập
    if (currentUser && currentUser.username === username) {
        currentUser.greenPoints = users[userIdx].greenPoints;
        updateDisplay();
    }
}

// Hàm trừ điểm xanh (khi đổi thưởng)
function deductGreenPoints(username, points, reason) {
    let users = JSON.parse(localStorage.getItem('users'));
    const userIdx = users.findIndex(u => u.username === username);
    if (userIdx === -1) return false;
    
    if ((users[userIdx].greenPoints || 0) < points) {
        return false;
    }
    
    users[userIdx].greenPoints -= points;
    localStorage.setItem('users', JSON.stringify(users));
    
    let pointHistory = JSON.parse(localStorage.getItem('pointHistory')) || [];
    pointHistory.push({
        username: username,
        points: points,
        reason: reason,
        date: new Date().toLocaleString('vi-VN'),
        type: 'minus'
    });
    localStorage.setItem('pointHistory', JSON.stringify(pointHistory));
    
    if (currentUser && currentUser.username === username) {
        currentUser.greenPoints = users[userIdx].greenPoints;
        updateDisplay();
    }
    return true;
}

// Hàm đổi thưởng
function redeemReward(rewardName, pointsRequired) {
    if (!currentUser) {
        alert("Vui lòng đăng nhập để đổi thưởng!");
        return;
    }
    
    if (currentUser.role !== 'citizen') {
        alert("Chỉ cư dân mới có thể đổi thưởng!");
        return;
    }
    
    const currentPoints = currentUser.greenPoints || 0;
    if (currentPoints < pointsRequired) {
        alert(`❌ Bạn không đủ Điểm Xanh!\nCần: ${pointsRequired} điểm\nHiện có: ${currentPoints} điểm`);
        return;
    }
    
    if (confirm(`Bạn có chắc muốn đổi ${rewardName} với ${pointsRequired} Điểm Xanh?`)) {
        const success = deductGreenPoints(currentUser.username, pointsRequired, `Đổi thưởng: ${rewardName}`);
        if (success) {
            showNotification(`🎉 Chúc mừng! Bạn đã đổi thành công ${rewardName}!`, 'success');
            alert(`🎉 Đổi thưởng thành công!\nBạn đã nhận được: ${rewardName}`);
            updateDisplay();
            
            let redeemHistory = JSON.parse(localStorage.getItem('redeemHistory')) || [];
            redeemHistory.push({
                username: currentUser.username,
                reward: rewardName,
                points: pointsRequired,
                date: new Date().toLocaleString('vi-VN')
            });
            localStorage.setItem('redeemHistory', JSON.stringify(redeemHistory));
        }
    }
}

// Hàm cập nhật hiển thị điểm xanh
function updateDisplay() {
    if (currentUser) {
        const pointsDisplay = document.getElementById('user-green-points');
        const pointsDisplayLarge = document.getElementById('user-green-points-display');
        if (pointsDisplay) pointsDisplay.textContent = currentUser.greenPoints || 0;
        if (pointsDisplayLarge) pointsDisplayLarge.textContent = currentUser.greenPoints || 0;
        document.getElementById('user-bank-display').innerText = `${currentUser.bankBalance.toLocaleString()} VNĐ`;
    }
}

// =========================================================================
// TÍCH HỢP CỔNG THANH TOÁN (MOMO, ZALOPAY, VNPAY, VIETQR)
// =========================================================================

let selectedPaymentMethod = null;

// Mở modal nạp tiền
function openDepositModal() {
    document.getElementById('deposit-modal').classList.remove('hidden');
    document.getElementById('deposit-amount').value = '';
    document.getElementById('selected-payment').innerHTML = '<i class="fa-solid fa-circle-info"></i> Vui lòng chọn phương thức thanh toán';
    document.getElementById('qr-code-container').style.display = 'none';
    selectedPaymentMethod = null;
    document.querySelectorAll('.payment-method').forEach(el => el.classList.remove('selected'));
}

// Đóng modal nạp tiền
function closeDepositModal() {
    document.getElementById('deposit-modal').classList.add('hidden');
}

// Chọn phương thức thanh toán
function selectPayment(method) {
    selectedPaymentMethod = method;
    document.querySelectorAll('.payment-method').forEach(el => el.classList.remove('selected'));
    const methods = document.querySelectorAll('.payment-method');
    const methodMap = { 'momo': 0, 'zalopay': 1, 'vnpay': 2, 'vietqr': 3 };
    if (methodMap[method] !== undefined) {
        methods[methodMap[method]].classList.add('selected');
    }
    
    const methodNames = {
        'momo': 'MoMo',
        'zalopay': 'ZaloPay',
        'vnpay': 'VNPay',
        'vietqr': 'VietQR'
    };
    document.getElementById('selected-payment').innerHTML = 
        `<i class="fa-solid fa-check-circle" style="color: #16a34a;"></i> Đã chọn: <strong>${methodNames[method]}</strong>`;
    
    const qrContainer = document.getElementById('qr-code-container');
    qrContainer.style.display = 'block';
    const transactionId = 'TX' + Date.now().toString().slice(-8);
    document.getElementById('transaction-id').textContent = transactionId;
    
    const qrImage = document.getElementById('qr-code-image');
    const canvas = document.createElement('canvas');
    canvas.width = 150;
    canvas.height = 150;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 150, 150);
    const colors = ['#000000', '#1a1a1a', '#2d2d2d', '#404040'];
    for (let i = 0; i < 15; i++) {
        for (let j = 0; j < 15; j++) {
            if (Math.random() > 0.55) {
                ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
                ctx.fillRect(i * 10 + 5, j * 10 + 5, 8, 8);
            }
        }
    }
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(55, 55, 40, 40);
    ctx.fillStyle = '#000000';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('QR', 75, 78);
    qrImage.src = canvas.toDataURL('image/png');
}

// Xử lý nạp tiền
function processDeposit() {
    const amount = parseInt(document.getElementById('deposit-amount').value);
    if (!amount || amount < 10000) {
        alert("❌ Vui lòng nhập số tiền hợp lệ (tối thiểu 10.000đ)!");
        return;
    }
    if (!selectedPaymentMethod) {
        alert("❌ Vui lòng chọn phương thức thanh toán!");
        return;
    }
    
    const methodNames = {
        'momo': 'MoMo',
        'zalopay': 'ZaloPay',
        'vnpay': 'VNPay',
        'vietqr': 'VietQR'
    };
    
    if (confirm(`Xác nhận nạp ${amount.toLocaleString()}đ qua ${methodNames[selectedPaymentMethod]}?`)) {
        document.getElementById('selected-payment').innerHTML = 
            `<i class="fa-solid fa-spinner fa-spin" style="color: #0284c7;"></i> Đang xử lý thanh toán...`;
        
        setTimeout(() => {
            let users = JSON.parse(localStorage.getItem('users'));
            const userIdx = users.findIndex(u => u.username === currentUser.username);
            users[userIdx].bankBalance += amount;
            localStorage.setItem('users', JSON.stringify(users));
            currentUser.bankBalance = users[userIdx].bankBalance;
            
            saveTransaction(currentUser.username, 'plus', amount, 
                `Nạp tiền qua ${methodNames[selectedPaymentMethod]} - Mã GD: ${document.getElementById('transaction-id').textContent}`);
            
            updateDisplay();
            closeDepositModal();
            showNotification(`💰 Nạp tiền thành công! +${amount.toLocaleString()} VNĐ`, 'success');
            alert(`✅ Nạp tiền thành công!\nSố tiền: ${amount.toLocaleString()} VNĐ\nPhương thức: ${methodNames[selectedPaymentMethod]}`);
        }, 2000);
    }
}

// =========================================================================
// HÀM ĐĂNG NHẬP / ĐĂNG XUẤT
// =========================================================================

function switchAuthTab(tab) {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');
    if (tab === 'login') {
        loginForm.classList.remove('hidden'); 
        registerForm.classList.add('hidden');
        tabLogin.classList.add('active'); 
        tabRegister.classList.remove('active');
    } else {
        loginForm.classList.add('hidden'); 
        registerForm.classList.remove('hidden');
        tabLogin.classList.remove('active'); 
        tabRegister.classList.add('active');
    }
}

function handleLogin() {
    const uName = document.getElementById('login-username').value.trim();
    const pWord = document.getElementById('login-password').value.trim();
    const usersData = localStorage.getItem('users');
    if (!usersData) {
        alert("❌ Không tìm thấy dữ liệu! Vui lòng tải lại trang.");
        return;
    }
    const users = JSON.parse(usersData);
    const user = users.find(u => u.username === uName && u.password === pWord);
    if(!user) {
        alert("❌ Sai tài khoản hoặc mật khẩu!\n\n📋 Tài khoản mặc định:\n- admin / 123\n- quanlydoi / 123\n- nhanvien1-nhanvien10 / 123\n- cudan1-cudan30 / 123");
        return;
    }
    currentUser = user;
    showMainDashboard();
}

function handleLogout() {
    if (typeof isVideoRunning !== 'undefined' && isVideoRunning) toggleCamera();
    currentUser = null;
    document.getElementById('main-section').classList.add('hidden');
    document.getElementById('auth-section').classList.remove('hidden');
}

// =========================================================================
// HÀM HIỂN THỊ DASHBOARD
// =========================================================================

function showMainDashboard() {
    document.getElementById('auth-section').classList.add('hidden');
    document.getElementById('main-section').classList.remove('hidden');
    document.getElementById('current-user-name').innerText = currentUser.fullname;
    
    let roleTxt = "Cư dân";
    if(currentUser.role === 'admin') roleTxt = "Quản trị viên";
    if(currentUser.role === 'collector_manager') roleTxt = "Quản lý đội gom rác";
    if(currentUser.role === 'collector_staff') roleTxt = "Nhân viên đi thu gom";
    document.getElementById('current-user-role').innerText = roleTxt;
    document.getElementById('user-bank-display').innerText = `${currentUser.bankBalance.toLocaleString()} VNĐ`;
    updateDisplay();

    document.getElementById('role-citizen').classList.add('hidden');
    document.getElementById('role-collector-manager').classList.add('hidden');
    document.getElementById('role-collector-staff').classList.add('hidden');
    document.getElementById('role-admin').classList.add('hidden');

    if(currentUser.role === 'citizen') {
        document.getElementById('role-citizen').classList.remove('hidden');
        document.getElementById('report-status').innerText = currentUser.hasReportedThisWeek ? "Đã báo cáo (Chờ gom)" : "Chưa báo cáo";
        setTimeout(loadNotifications, 300);
    } else if (currentUser.role === 'collector_manager') {
        document.getElementById('role-collector-manager').classList.remove('hidden');
        loadCollectorTable();
        setTimeout(initManagerMap, 300);
    } else if (currentUser.role === 'collector_staff') {
        document.getElementById('role-collector-staff').classList.remove('hidden');
        loadStaffTasks();
        setTimeout(initStaffMap, 300);
    } else if (currentUser.role === 'admin') {
        document.getElementById('role-admin').classList.remove('hidden');
        loadAdminTable();
        loadAdminFeedbackTable();
        setTimeout(renderCharts, 300);
    }
}

// =========================================================================
// HÀM LƯU GIAO DỊCH
// =========================================================================

function saveTransaction(username, type, amount, reason) {
    let history = JSON.parse(localStorage.getItem('walletHistory')) || [];
    history.push({
        username: username,
        type: type,
        amount: amount,
        reason: reason,
        date: new Date().toLocaleString('vi-VN')
    });
    localStorage.setItem('walletHistory', JSON.stringify(history));
}

// =========================================================================
// HÀM QUẢN LÝ VÍ
// =========================================================================

function handleWalletActions() {
    const choice = prompt("HỆ THỐNG VÍ & ĐIỂM XANH\n\n" +
        "1. Nạp tiền vào ví (MoMo/ZaloPay/VNPay/VietQR)\n" +
        "2. Xem lịch sử giao dịch\n" +
        "3. Xem Điểm Xanh & Lịch sử đổi thưởng\n\n" +
        "Nhập số (1, 2 hoặc 3):");
    
    if (choice === "1") {
        openDepositModal();
    } else if (choice === "2") {
        let history = JSON.parse(localStorage.getItem('walletHistory')) || [];
        let myHistory = history.filter(h => h.username === currentUser.username);
        if (myHistory.length === 0) {
            return alert("Tài khoản này hiện chưa ghi nhận biến động số dư nào.");
        }
        let logText = `📊 LỊCH SỬ GIAO DỊCH (${currentUser.fullname}):\n\n`;
        myHistory.slice(-10).reverse().forEach((h, index) => {
            let sign = h.type === 'plus' ? '+' : '-';
            logText += `${index + 1}. [${h.date}]\n   ${sign}${h.amount.toLocaleString()}đ\n   ${h.reason}\n\n`;
        });
        alert(logText);
    } else if (choice === "3") {
        const user = JSON.parse(localStorage.getItem('users')).find(u => u.username === currentUser.username);
        const points = user.greenPoints || 0;
        let pointHistory = JSON.parse(localStorage.getItem('pointHistory')) || [];
        let myPointHistory = pointHistory.filter(h => h.username === currentUser.username);
        let redeemHistory = JSON.parse(localStorage.getItem('redeemHistory')) || [];
        let myRedeemHistory = redeemHistory.filter(h => h.username === currentUser.username);
        
        let logText = `🌿 ĐIỂM XANH CỦA BẠN\n\n`;
        logText += `🌱 Tổng điểm hiện có: ${points} điểm\n\n`;
        logText += `📜 Lịch sử điểm (10 gần nhất):\n`;
        if (myPointHistory.length === 0) {
            logText += `   Chưa có hoạt động nào.\n`;
        } else {
            myPointHistory.slice(-10).reverse().forEach((h, i) => {
                const sign = h.type === 'plus' ? '+' : '-';
                logText += `   ${i+1}. ${h.date}\n      ${sign}${h.points} điểm - ${h.reason}\n`;
            });
        }
        logText += `\n🎁 Lịch sử đổi thưởng:\n`;
        if (myRedeemHistory.length === 0) {
            logText += `   Chưa đổi thưởng lần nào.\n`;
        } else {
            myRedeemHistory.slice(-5).reverse().forEach((h, i) => {
                logText += `   ${i+1}. ${h.date}\n      ${h.reward} (${h.points} điểm)\n`;
            });
        }
        alert(logText);
    } else if (choice !== null) {
        alert("Tính năng chọn không hợp lệ!");
    }
}

// =========================================================================
// HÀM BÁO CÁO RÁC
// =========================================================================

function submitWeeklyReport() {
    if(currentUser.hasReportedThisWeek) return alert("Tuần này bạn đã gửi báo cáo rồi!");
    const type = document.getElementById('report-garbage-type').value;
    let reports = JSON.parse(localStorage.getItem('reports'));
    reports.push({
        id: Date.now(), 
        username: currentUser.username, 
        fullname: currentUser.fullname,
        address: `Phòng ${currentUser.room} Tòa ${currentUser.block}`, 
        garbageType: type, 
        status: 'Đang chờ thu gom', 
        assignedTo: 'Chưa phân công',
        assignedToUsername: ''
    });
    localStorage.setItem('reports', JSON.stringify(reports));

    let users = JSON.parse(localStorage.getItem('users'));
    users.find(u => u.username === currentUser.username).hasReportedThisWeek = true;
    currentUser.hasReportedThisWeek = true;
    localStorage.setItem('users', JSON.stringify(users));
    
    let pointsEarned = 0;
    if (type.includes('tái chế')) {
        pointsEarned = 30;
    } else if (type.includes('hữu cơ')) {
        pointsEarned = 20;
    } else {
        pointsEarned = 10;
    }
    addGreenPoints(currentUser.username, pointsEarned, `Phân loại rác đúng cách - ${type.substring(0, 30)}...`);
    
    showNotification(`🌿 Bạn được cộng ${pointsEarned} Điểm Xanh!`, 'success');
    updateDisplay();
    showMainDashboard();
    alert(`✅ Gửi lệnh thu gom rác thành công!\n🌿 Bạn nhận được +${pointsEarned} Điểm Xanh!`);
}

// =========================================================================
// HÀM KHIẾU NẠI KÈM HÌNH ẢNH
// =========================================================================

let tempImages = [];

document.addEventListener('DOMContentLoaded', function() {
    const imageInput = document.getElementById('feedback-image');
    if (imageInput) {
        imageInput.addEventListener('change', function(e) {
            const previewContainer = document.getElementById('image-preview');
            previewContainer.innerHTML = '';
            tempImages = [];
            const files = e.target.files;
            if (files.length === 0) return;
            const maxFiles = Math.min(files.length, 3);
            for (let i = 0; i < maxFiles; i++) {
                const file = files[i];
                if (file.size > 5 * 1024 * 1024) {
                    alert(`Ảnh ${file.name} vượt quá 5MB. Vui lòng chọn ảnh nhỏ hơn.`);
                    continue;
                }
                const reader = new FileReader();
                reader.onload = function(e) {
                    tempImages.push({
                        name: file.name,
                        data: e.target.result,
                        size: file.size
                    });
                    const imgDiv = document.createElement('div');
                    imgDiv.className = 'preview-item';
                    imgDiv.innerHTML = `
                        <img src="${e.target.result}" alt="${file.name}" />
                        <span class="preview-remove" onclick="removeImage(${tempImages.length - 1})">×</span>
                    `;
                    previewContainer.appendChild(imgDiv);
                };
                reader.readAsDataURL(file);
            }
        });
    }
});

function removeImage(index) {
    tempImages.splice(index, 1);
    const previewContainer = document.getElementById('image-preview');
    previewContainer.innerHTML = '';
    tempImages.forEach((img, i) => {
        const imgDiv = document.createElement('div');
        imgDiv.className = 'preview-item';
        imgDiv.innerHTML = `
            <img src="${img.data}" alt="${img.name}" />
            <span class="preview-remove" onclick="removeImage(${i})">×</span>
        `;
        previewContainer.appendChild(imgDiv);
    });
}

function sendFeedbackWithImage() {
    const content = document.getElementById('feedback-content').value.trim();
    if(!content) {
        alert("Vui lòng nhập nội dung khiếu nại!");
        return;
    }
    let feedbacks = JSON.parse(localStorage.getItem('feedbacks'));
    const images = tempImages.map(img => img.data);
    feedbacks.push({
        id: Date.now(),
        from: currentUser.fullname,
        address: `Phòng ${currentUser.room} Tòa ${currentUser.block}`,
        content: content,
        images: images,
        date: new Date().toLocaleString('vi-VN'),
        status: "Chưa xử lý"
    });
    localStorage.setItem('feedbacks', JSON.stringify(feedbacks));
    document.getElementById('feedback-content').value = '';
    document.getElementById('feedback-image').value = '';
    document.getElementById('image-preview').innerHTML = '';
    tempImages = [];
    showNotification('Đã gửi khiếu nại kèm hình ảnh thành công!', 'success');
    alert("Đã gửi khiếu nại kèm hình ảnh lên ban quản lý thành công.");
}

function viewImage(imageSrc) {
    document.getElementById('image-modal').classList.remove('hidden');
    document.getElementById('modal-image-display').src = imageSrc;
}

function closeImageModal() {
    document.getElementById('image-modal').classList.add('hidden');
}

// =========================================================================
// HÀM QUẢN LÝ BÁO CÁO (CHO QUẢN LÝ ĐỘI)
// =========================================================================

function loadCollectorTable() {
    const reports = JSON.parse(localStorage.getItem('reports'));
    const tbody = document.querySelector('#collector-table tbody');
    tbody.innerHTML = '';
    const users = JSON.parse(localStorage.getItem('users'));
    const staffList = users.filter(u => u.role === 'collector_staff');
    
    reports.forEach(r => {
        const tr = document.createElement('tr');
        let statusColor = "#e67e22";
        if(r.status === 'Nhân viên đang đến') statusColor = "#0984e3";
        if(r.status === 'Đã thu xong') statusColor = "#00b894";

        let staffOptions = '';
        staffList.forEach(staff => {
            staffOptions += `<option value="${staff.username}">${staff.fullname}</option>`;
        });

        tr.innerHTML = `
            <td><b>${r.fullname}</b></td>
            <td>${r.address}</td>
            <td>${r.garbageType}</td>
            <td><span style="color: ${statusColor}; font-weight:bold;">● ${r.status}</span></td>
            <td><mark>${r.assignedTo}</mark></td>
            <td>
                ${r.status === 'Đang chờ thu gom' ? `
                    <select id="select-staff-${r.id}" style="width:auto; padding:6px 10px; font-size:13px; margin-right:5px;">
                        ${staffOptions}
                    </select>
                    <button onclick="assignStaffTask(${r.id})">Giao Việc</button>
                ` : `<span style="color:gray; font-size:13px;">🔒 Hệ thống đã khóa</span>`}
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function assignStaffTask(reportId) {
    const staffUsername = document.getElementById(`select-staff-${reportId}`).value;
    let users = JSON.parse(localStorage.getItem('users'));
    let staffUser = users.find(u => u.username === staffUsername);
    if (!staffUser) {
        alert("❌ Không tìm thấy nhân viên này!");
        return;
    }
    let reports = JSON.parse(localStorage.getItem('reports'));
    let rep = reports.find(r => r.id === reportId);
    rep.status = 'Nhân viên đang đến';
    rep.assignedTo = staffUser.fullname; 
    rep.assignedToUsername = staffUsername; 
    localStorage.setItem('reports', JSON.stringify(reports));
    
    // Gửi thông báo đến cư dân
    const citizen = users.find(u => u.username === rep.username);
    if (citizen) {
        const notif = {
            id: Date.now() + Math.random(),
            message: `🚛 Nhân viên ${staffUser.fullname} đang đến thu gom rác tại phòng ${citizen.room} Tòa ${citizen.block}`,
            type: 'info',
            date: new Date().toLocaleString('vi-VN'),
            recipients: [citizen.username]
        };
        let notifications = JSON.parse(localStorage.getItem('notifications')) || [];
        notifications.push(notif);
        localStorage.setItem('notifications', JSON.stringify(notifications));
        if (currentUser && currentUser.username === citizen.username) {
            showNotification(notif.message, 'info');
        }
    }
    
    alert(`✅ Đã điều lệnh phân công việc cho nhân viên ${staffUser.fullname}!`);
    loadCollectorTable();
}

// =========================================================================
// HÀM CHO NHÂN VIÊN THU GOM
// =========================================================================

function loadStaffTasks() {
    const reports = JSON.parse(localStorage.getItem('reports'));
    const container = document.getElementById('staff-task-list');
    container.innerHTML = '';
    const myTasks = reports.filter(r => r.assignedToUsername === currentUser.username && r.status !== 'Đã thu xong');
    if(myTasks.length === 0) { container.innerHTML = '<p style="padding:20px; grid-column: 1/-1; text-align:center; color:gray;">🎉 Tuyệt vời! Bạn đã hoàn thành sạch sẽ lịch phân công thu gom.</p>'; return; }
    
    myTasks.forEach(t => {
        const div = document.createElement('div');
        div.className = 'staff-card animate-fade';
        div.innerHTML = `
            <h3 style="color:#0984e3;">📍 ${t.address}</h3>
            <p style="margin:2px 0">Khách hàng: <b>${t.fullname}</b></p>
            <p style="margin:2px 0">Loại rác cần gom: <span style="background:#fff3e0; color:#e67e22; padding:2px 6px; border-radius:4px; font-weight:500;">${t.garbageType}</span></p>
            <button class="btn-success" style="margin-top:15px; width:100%; padding:10px;" onclick="completeStaffTask(${t.id})">✔️ Xác Nhận Đã Thu Gom Xong</button>
        `;
        container.appendChild(div);
    });
}

function completeStaffTask(id) {
    let reports = JSON.parse(localStorage.getItem('reports'));
    let task = reports.find(r => r.id === id);
    task.status = 'Đã thu xong';
    localStorage.setItem('reports', JSON.stringify(reports));

    let users = JSON.parse(localStorage.getItem('users'));
    let staffIdx = users.findIndex(u => u.username === currentUser.username);
    users[staffIdx].bankBalance += 100000;
    currentUser.bankBalance = users[staffIdx].bankBalance;
    
    addGreenPoints(currentUser.username, 15, `Hoàn thành đơn thu gom - Hộ ${task.fullname}`);
    
    localStorage.setItem('users', JSON.stringify(users));
    saveTransaction(currentUser.username, 'plus', 100000, `Nhận thù lao hoàn thành đơn thu gom tại hộ cư dân ${task.fullname}`);

    showNotification(`🌿 Bạn được cộng 15 Điểm Xanh cho nhân viên xuất sắc!`, 'success');
    updateDisplay();
    alert(`✅ ${currentUser.fullname} đã báo cáo hoàn thành đơn hàng về hệ thống.\n💰 +100.000 VNĐ thù lao\n🌿 +15 Điểm Xanh!`);
    showMainDashboard();
}

// =========================================================================
// HÀM CHO ADMIN
// =========================================================================

function loadAdminTable() {
    const users = JSON.parse(localStorage.getItem('users'));
    const tbody = document.querySelector('#admin-table tbody'); 
    tbody.innerHTML = '';
    users.forEach(u => {
        const addr = u.role === 'citizen' ? `Phòng ${u.room} Tòa ${u.block}` : 'Hệ thống';
        const tr = document.createElement('tr');
        let roleBadgeColor = "#2d3436";
        if(u.role === 'admin') roleBadgeColor = "#d63031";
        if(u.role === 'collector_manager') roleBadgeColor = "#0984e3";
        if(u.role === 'collector_staff') roleBadgeColor = "#2ecc71";

        tr.innerHTML = `
            <td><b>${u.username}</b></td>
            <td>${u.fullname}</td>
            <td>${addr}</td>
            <td style="color:#27ae60; font-weight:600;">${u.bankBalance.toLocaleString()}đ</td>
            <td style="color:#16a34a; font-weight:600;">🌿 ${(u.greenPoints || 0).toLocaleString()}</td>
            <td><span style="background:${roleBadgeColor}; color:white; font-size:11px; padding:3px 8px; border-radius:20px; font-weight:bold; text-transform:uppercase;">${u.role}</span></td>
            <td>${u.role !== 'admin' ? `<button class="btn-delete" onclick="adminDeleteUser('${u.username}')">Xóa</button>` : '<i style="color:gray; font-size:13px">Hệ thống bảo vệ</i>'}</td>
        `;
        tbody.appendChild(tr);
    });
}

function adminDeleteUser(username) {
    if(!confirm("Xóa tài khoản này vĩnh viễn khỏi cơ sở dữ liệu?")) return;
    let users = JSON.parse(localStorage.getItem('users'));
    users = users.filter(u => u.username !== username);
    localStorage.setItem('users', JSON.stringify(users)); 
    loadAdminTable();
}

function loadAdminFeedbackTable() {
    const feedbacks = JSON.parse(localStorage.getItem('feedbacks'));
    const tbody = document.querySelector('#admin-feedback-table tbody');
    tbody.innerHTML = '';
    
    if(feedbacks.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color:gray; padding:20px;">Hiện không có khiếu nại nào.</td></tr>';
        return;
    }

    feedbacks.forEach(f => {
        const tr = document.createElement('tr');
        const isDone = f.status === "Đã giải quyết";
        let imageHtml = 'Không có ảnh';
        if (f.images && f.images.length > 0) {
            imageHtml = `<button onclick="viewImage('${f.images[0]}')" style="background: #0984e3; color: white; padding: 4px 10px; font-size: 11px; border-radius: 4px; border: none; cursor: pointer;">
                <i class="fa-solid fa-image"></i> Xem ${f.images.length} ảnh
            </button>`;
        }
        tr.innerHTML = `
            <td><small style="color:gray;">${f.date}</small></td>
            <td><b>${f.from}</b></td>
            <td><mark>${f.address}</mark></td>
            <td><span style="color:#d63031; font-weight:500;">${f.content}</span></td>
            <td>${imageHtml}</td>
            <td><b style="color: ${isDone ? '#00b894' : '#d63031'};">${f.status}</b></td>
            <td>
                ${!isDone ? `<button style="background:linear-gradient(135deg, #2ecc71 0%, #27ae60 100%); font-size:11px; border-radius:6px; padding: 6px 12px; border: none; color: white; cursor: pointer;" onclick="resolveFeedback(${f.id})">Đánh dấu xử lý</button>` : `<span style="color:#00b894; font-weight:600;">Nghiệm thu ✔</span>`}
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function resolveFeedback(id) {
    let feedbacks = JSON.parse(localStorage.getItem('feedbacks'));
    let item = feedbacks.find(f => f.id === id);
    if(item) {
        item.status = "Đã giải quyết";
        localStorage.setItem('feedbacks', JSON.stringify(feedbacks));
        alert("Đã xử lý xong khiếu nại của cư dân.");
        loadAdminFeedbackTable();
    }
}

// =========================================================================
// HÀM QUÉT TỰ ĐỘNG
// =========================================================================

function runWeeklyCheck() {
    let users = JSON.parse(localStorage.getItem('users'));
    let log = [];
    users.forEach(u => {
        if(u.role === 'citizen') {
            if (!u.hasReportedThisWeek) { 
                u.bankBalance -= 500000; 
                log.push(`❌ ${u.fullname} bị phạt 500.000đ do lười phân loại`);
                saveTransaction(u.username, 'minus', 500000, "Phạt tự động định kỳ do không thực hiện khai báo thu gom đúng lịch tuần");
            }
            else { 
                u.goodYearsCount++; 
                if(u.goodYearsCount >= 3) log.push(`⭐ Đề cử ${u.fullname} là Công dân sống Xanh Xuất Sắc!`); 
            }
            u.hasReportedThisWeek = false;
        }
    });
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('reports', JSON.stringify([]));
    
    let freshMe = users.find(u => u.username === currentUser.username);
    if(freshMe) currentUser.bankBalance = freshMe.bankBalance;
    
    alert("KẾT QUẢ ĐỐI SOÁT TỰ ĐỘNG TOÀN KHU HÀNG TUẦN:\n\n" + log.join("\n"));
    showMainDashboard();
}

// =========================================================================
// HÀM ĐĂNG KÝ
// =========================================================================

function handleRegister() {
    const fullname = document.getElementById('reg-fullname').value.trim();
    const username = document.getElementById('reg-username').value.trim();
    const password = document.getElementById('reg-password').value.trim();
    const block = document.getElementById('reg-block').value.trim();
    const room = document.getElementById('reg-room').value.trim();
    const bankBalance = parseFloat(document.getElementById('reg-bank').value);

    if (!fullname || !username || !password || !block || !room || isNaN(bankBalance)) {
        alert("Vui lòng điền đầy đủ các thông tin đăng ký!");
        return;
    }
    if (bankBalance < 500000) {
        alert("Số dư ví tối thiểu khi tham gia hệ thống là 500.000 VNĐ.");
        return;
    }
    let users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
        alert("Tên đăng nhập này đã có người sử dụng. Vui lòng chọn tên khác!");
        return;
    }

    const newUser = {
        username: username, 
        password: password, 
        fullname: fullname, 
        role: 'citizen',
        block: block, 
        room: room, 
        bankBalance: bankBalance,
        greenPoints: 0,
        hasReportedThisWeek: false, 
        goodYearsCount: 0
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    saveTransaction(username, 'plus', bankBalance, "Số dư ký quỹ khởi tạo liên kết tài khoản cư dân xanh");
    alert("Chúc mừng! Bạn đã đăng ký tài khoản cư dân xanh thành công.");
    
    document.getElementById('reg-fullname').value = '';
    document.getElementById('reg-username').value = '';
    document.getElementById('reg-password').value = '';
    document.getElementById('reg-block').value = '';
    document.getElementById('reg-room').value = '';
    switchAuthTab('login');
}

// =========================================================================
// HÀM HỦY TÀI KHOẢN
// =========================================================================

function leaveHouse() {
    if(confirm("Hành động này sẽ hủy kích hoạt và xóa vĩnh viễn mọi dữ liệu tài khoản cư dân xanh của bạn. Bạn vẫn muốn tiếp tục?")) {
        let users = JSON.parse(localStorage.getItem('users'));
        users = users.filter(u => u.username !== currentUser.username);
        localStorage.setItem('users', JSON.stringify(users));
        alert("Đã hủy liên kết và xóa tài khoản thành công.");
        handleLogout();
    }
}

// =========================================================================
// HÀM THÔNG BÁO
// =========================================================================

function showNotification(message, type = 'info') {
    const notificationArea = document.getElementById('notification-area');
    if (!notificationArea) return;
    if (notificationArea.innerHTML.includes('Chưa có thông báo nào')) {
        notificationArea.innerHTML = '';
    }
    const colors = {
        info: '#0284c7',
        success: '#16a34a',
        warning: '#d97706',
        danger: '#dc2626'
    };
    const icons = {
        info: 'fa-circle-info',
        success: 'fa-circle-check',
        warning: 'fa-triangle-exclamation',
        danger: 'fa-circle-exclamation'
    };
    const notifDiv = document.createElement('div');
    notifDiv.className = 'notification-item animate-fade';
    notifDiv.style.cssText = `
        padding: 12px 15px;
        margin-bottom: 8px;
        border-radius: var(--radius-md);
        background: ${colors[type]}15;
        border-left: 4px solid ${colors[type]};
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 0.9rem;
    `;
    notifDiv.innerHTML = `
        <i class="fa-solid ${icons[type]}" style="color: ${colors[type]};"></i>
        <span style="flex: 1;">${message}</span>
        <span style="font-size: 0.75rem; color: #94a3b8;">${new Date().toLocaleTimeString('vi-VN')}</span>
    `;
    notificationArea.prepend(notifDiv);
    while (notificationArea.children.length > 10) {
        notificationArea.removeChild(notificationArea.lastChild);
    }
}

function loadNotifications() {
    if (!currentUser || currentUser.role !== 'citizen') return;
    const notifications = JSON.parse(localStorage.getItem('notifications')) || [];
    const userNotifs = notifications.filter(n => n.recipients.includes(currentUser.username));
    const notificationArea = document.getElementById('notification-area');
    if (notificationArea) {
        if (userNotifs.length === 0) {
            notificationArea.innerHTML = '<p style="color: #64748b; text-align: center; padding: 20px;">Chưa có thông báo nào</p>';
        } else {
            notificationArea.innerHTML = '';
            const latest = userNotifs.slice(-10).reverse();
            latest.forEach(n => {
                const colors = {
                    info: '#0284c7',
                    success: '#16a34a',
                    warning: '#d97706',
                    danger: '#dc2626'
                };
                const div = document.createElement('div');
                div.className = 'notification-item';
                div.style.cssText = `
                    padding: 10px 12px;
                    margin-bottom: 6px;
                    border-radius: var(--radius-md);
                    background: ${colors[n.type] || '#0284c7'}15;
                    border-left: 3px solid ${colors[n.type] || '#0284c7'};
                    font-size: 0.85rem;
                `;
                div.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <i class="fa-solid fa-bell" style="color: ${colors[n.type] || '#0284c7'};"></i>
                        <span style="flex: 1;">${n.message}</span>
                    </div>
                    <div style="font-size: 0.7rem; color: #94a3b8; margin-top: 4px;">${n.date}</div>
                `;
                notificationArea.appendChild(div);
            });
        }
    }
}

// =========================================================================
// HÀM ĐỔI MẬT KHẨU
// =========================================================================

function showChangePasswordModal() {
    document.getElementById('change-password-modal').classList.remove('hidden');
    document.getElementById('old-password').value = '';
    document.getElementById('new-password').value = '';
    document.getElementById('confirm-password').value = '';
    document.getElementById('password-error').classList.add('hidden');
    setTimeout(() => document.getElementById('old-password').focus(), 100);
}

function closeChangePasswordModal() {
    document.getElementById('change-password-modal').classList.add('hidden');
}

function handleChangePassword() {
    const oldPass = document.getElementById('old-password').value.trim();
    const newPass = document.getElementById('new-password').value.trim();
    const confirmPass = document.getElementById('confirm-password').value.trim();
    const errorEl = document.getElementById('password-error');

    errorEl.classList.add('hidden');
    errorEl.innerText = '';

    if (!oldPass || !newPass || !confirmPass) {
        errorEl.innerText = '⚠️ Vui lòng điền đầy đủ tất cả các trường.';
        errorEl.classList.remove('hidden');
        return;
    }
    if (oldPass !== currentUser.password) {
        errorEl.innerText = '❌ Mật khẩu hiện tại không đúng. Vui lòng thử lại.';
        errorEl.classList.remove('hidden');
        return;
    }
    if (newPass.length < 3) {
        errorEl.innerText = '⚠️ Mật khẩu mới phải có ít nhất 3 ký tự.';
        errorEl.classList.remove('hidden');
        return;
    }
    if (newPass === oldPass) {
        errorEl.innerText = '⚠️ Mật khẩu mới không được trùng với mật khẩu cũ.';
        errorEl.classList.remove('hidden');
        return;
    }
    if (newPass !== confirmPass) {
        errorEl.innerText = '❌ Xác nhận mật khẩu mới không khớp.';
        errorEl.classList.remove('hidden');
        return;
    }

    let users = JSON.parse(localStorage.getItem('users'));
    const userIndex = users.findIndex(u => u.username === currentUser.username);
    if (userIndex === -1) {
        errorEl.innerText = '❌ Không tìm thấy tài khoản. Vui lòng đăng nhập lại.';
        errorEl.classList.remove('hidden');
        return;
    }
    users[userIndex].password = newPass;
    localStorage.setItem('users', JSON.stringify(users));
    currentUser.password = newPass;
    closeChangePasswordModal();
    alert('✅ Đổi mật khẩu thành công! Vui lòng sử dụng mật khẩu mới cho lần đăng nhập tiếp theo.');
}

// =========================================================================
// HÀM BẢN ĐỒ VÀ TỐI ƯU LỘ TRÌNH
// =========================================================================

let mapManager = null;
let mapStaff = null;

const buildingCoordinates = {
    'T1': { lat: 21.0285, lng: 105.8542 },
    'T2': { lat: 21.0290, lng: 105.8550 },
    'T3': { lat: 21.0295, lng: 105.8545 },
    'T4': { lat: 21.0280, lng: 105.8535 },
    'T5': { lat: 21.0300, lng: 105.8555 },
};

function getCoordinates(block, room) {
    const base = buildingCoordinates[block] || buildingCoordinates['T1'];
    const roomNum = parseInt(room) || 100;
    const offset = (roomNum - 100) * 0.0001;
    return {
        lat: base.lat + offset * 0.5,
        lng: base.lng + offset * 0.3
    };
}

function calculateDistance(point1, point2) {
    const dx = point1.lat - point2.lat;
    const dy = point1.lng - point2.lng;
    return Math.sqrt(dx * dx + dy * dy) * 111;
}

function findOptimalRoute(points) {
    if (points.length <= 1) return points;
    const visited = new Set();
    const route = [];
    let current = 0;
    route.push(points[current]);
    visited.add(current);
    while (visited.size < points.length) {
        let nearest = null;
        let minDist = Infinity;
        for (let i = 0; i < points.length; i++) {
            if (!visited.has(i)) {
                const dist = calculateDistance(points[current], points[i]);
                if (dist < minDist) {
                    minDist = dist;
                    nearest = i;
                }
            }
        }
        if (nearest !== null) {
            route.push(points[nearest]);
            visited.add(nearest);
            current = nearest;
        }
    }
    return route;
}

function initManagerMap() {
    if (mapManager) {
        mapManager.remove();
        mapManager = null;
    }
    mapManager = L.map('manager-map').setView([21.0285, 105.8542], 16);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(mapManager);
    
    const reports = JSON.parse(localStorage.getItem('reports')) || [];
    const users = JSON.parse(localStorage.getItem('users')) || [];
    reports.forEach(report => {
        const user = users.find(u => u.username === report.username);
        if (user) {
            const coords = getCoordinates(user.block, user.room);
            let color = '#e74c3c';
            let statusText = 'Đang chờ thu gom';
            if (report.status === 'Nhân viên đang đến') {
                color = '#f39c12';
                statusText = 'Nhân viên đang đến';
            } else if (report.status === 'Đã thu xong') {
                color = '#2ecc71';
                statusText = 'Đã thu xong';
            }
            const marker = L.circleMarker([coords.lat, coords.lng], {
                radius: 10,
                fillColor: color,
                color: '#fff',
                weight: 2,
                opacity: 1,
                fillOpacity: 0.8
            }).addTo(mapManager);
            marker.bindPopup(`
                <strong>${report.fullname}</strong><br>
                Phòng ${user.room} - Tòa ${user.block}<br>
                Loại rác: ${report.garbageType}<br>
                <span style="color: ${color};">● ${statusText}</span><br>
                <small>Nhân viên: ${report.assignedTo}</small>
            `);
        }
    });
}

function initStaffMap() {
    if (mapStaff) {
        mapStaff.remove();
        mapStaff = null;
    }
    mapStaff = L.map('staff-map').setView([21.0285, 105.8542], 16);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(mapStaff);
    
    const reports = JSON.parse(localStorage.getItem('reports')) || [];
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const myTasks = reports.filter(r => r.assignedToUsername === currentUser.username && r.status !== 'Đã thu xong');
    
    if (myTasks.length === 0) {
        document.getElementById('total-points').textContent = '0';
        document.getElementById('total-distance').textContent = '0 km';
        document.getElementById('total-time').textContent = '0 phút';
        return;
    }
    
    const points = [];
    const pointData = [];
    myTasks.forEach(task => {
        const user = users.find(u => u.username === task.username);
        if (user) {
            const coords = getCoordinates(user.block, user.room);
            points.push(coords);
            pointData.push({
                ...coords,
                task: task,
                user: user
            });
        }
    });
    
    const optimalRoute = findOptimalRoute(points);
    const routeLatLngs = optimalRoute.map(p => [p.lat, p.lng]);
    L.polyline(routeLatLngs, {
        color: '#00b894',
        weight: 4,
        opacity: 0.8,
        dashArray: '10, 10'
    }).addTo(mapStaff);
    
    optimalRoute.forEach((point, index) => {
        const data = pointData.find(p => p.lat === point.lat && p.lng === point.lng);
        if (data) {
            const marker = L.marker([point.lat, point.lng], {
                icon: L.divIcon({
                    className: 'custom-marker',
                    html: `<div style="background: #00b894; color: white; border-radius: 50%; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; font-weight: bold; border: 2px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3);">${index + 1}</div>`,
                    iconSize: [30, 30],
                    iconAnchor: [15, 15]
                })
            }).addTo(mapStaff);
            marker.bindPopup(`
                <strong>${index + 1}. ${data.task.fullname}</strong><br>
                Phòng ${data.user.room} - Tòa ${data.user.block}<br>
                Loại rác: ${data.task.garbageType}
            `);
        }
    });
    
    if (optimalRoute.length > 0) {
        const start = optimalRoute[0];
        L.marker([start.lat, start.lng], {
            icon: L.divIcon({
                className: 'start-marker',
                html: '<div style="background: #e74c3c; color: white; border-radius: 50%; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; font-size: 10px;">🏁</div>',
                iconSize: [20, 20],
                iconAnchor: [10, 10]
            })
        }).addTo(mapStaff);
    }
    
    if (routeLatLngs.length > 0) {
        const bounds = L.latLngBounds(routeLatLngs);
        mapStaff.fitBounds(bounds, { padding: [50, 50] });
    }
    
    document.getElementById('total-points').textContent = myTasks.length;
    let totalDist = 0;
    for (let i = 1; i < optimalRoute.length; i++) {
        totalDist += calculateDistance(optimalRoute[i-1], optimalRoute[i]);
    }
    document.getElementById('total-distance').textContent = totalDist.toFixed(2) + ' km';
    const estimatedTime = Math.round(totalDist * 10) + 5;
    document.getElementById('total-time').textContent = estimatedTime + ' phút';
}

// =========================================================================
// HÀM BIỂU ĐỒ THỐNG KÊ
// =========================================================================

let wasteTypeChart = null;
let weeklyTrendChart = null;

function calculateAnalytics() {
    const reports = JSON.parse(localStorage.getItem('reports')) || [];
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const totalWaste = reports.length * 5;
    document.getElementById('stat-total-waste').textContent = totalWaste + ' kg';
    
    const recycledCount = reports.filter(r => r.garbageType.includes('tái chế')).length;
    const recycleRate = reports.length > 0 ? Math.round((recycledCount / reports.length) * 100) : 0;
    document.getElementById('stat-recycled').textContent = recycleRate + '%';
    
    const activeCitizens = users.filter(u => u.role === 'citizen' && u.hasReportedThisWeek).length;
    document.getElementById('stat-households').textContent = activeCitizens;
    
    const totalGreenPoints = users.reduce((sum, u) => sum + (u.greenPoints || 0), 0);
    document.getElementById('stat-green-points').textContent = totalGreenPoints.toLocaleString();
    
    const wasteTypes = {
        'Rác tái chế': reports.filter(r => r.garbageType.includes('tái chế')).length,
        'Rác hữu cơ': reports.filter(r => r.garbageType.includes('hữu cơ')).length,
        'Rác vô cơ': reports.filter(r => r.garbageType.includes('vô cơ') || r.garbageType.includes('còn lại')).length
    };
    
    const weeklyData = [];
    const weeklyLabels = [];
    for (let i = 6; i >= 0; i--) {
        weeklyLabels.push(`Tuần ${i + 1}`);
        weeklyData.push(Math.floor(Math.random() * 20) + 10);
    }
    
    return { wasteTypes, weeklyData, weeklyLabels };
}

function renderCharts() {
    const data = calculateAnalytics();
    const ctx1 = document.getElementById('wasteTypeChart').getContext('2d');
    if (wasteTypeChart) wasteTypeChart.destroy();
    wasteTypeChart = new Chart(ctx1, {
        type: 'doughnut',
        data: {
            labels: ['♻️ Rác tái chế', '🍂 Rác hữu cơ', '🗑️ Rác vô cơ'],
            datasets: [{
                data: [data.wasteTypes['Rác tái chế'], data.wasteTypes['Rác hữu cơ'], data.wasteTypes['Rác vô cơ']],
                backgroundColor: ['#00b894', '#fdcb6e', '#636e72'],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                }
            },
            cutout: '60%'
        }
    });
    
    const ctx2 = document.getElementById('weeklyTrendChart').getContext('2d');
    if (weeklyTrendChart) weeklyTrendChart.destroy();
    weeklyTrendChart = new Chart(ctx2, {
        type: 'line',
        data: {
            labels: data.weeklyLabels,
            datasets: [{
                label: 'Lượng rác (kg)',
                data: data.weeklyData,
                borderColor: '#0984e3',
                backgroundColor: 'rgba(9, 132, 227, 0.1)',
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#0984e3',
                pointBorderColor: '#fff',
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        display: false
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            },
            interaction: {
                intersect: false,
                mode: 'index'
            }
        }
    });
}

// =========================================================================
// KIỂM TRA CUỐI TUẦN TỰ ĐỘNG
// =========================================================================

function checkWeekendReminder() {
    const today = new Date();
    const day = today.getDay();
    if (day === 6 || day === 0) {
        const users = JSON.parse(localStorage.getItem('users'));
        users.forEach(u => {
            if (u.role === 'citizen' && !u.hasReportedThisWeek) {
                const notif = {
                    id: Date.now() + Math.random(),
                    message: "⚠️ Hôm nay là cuối tuần! Hãy phân loại rác và báo cáo để tránh bị phạt 500.000đ.",
                    type: 'warning',
                    date: new Date().toLocaleString('vi-VN'),
                    recipients: [u.username]
                };
                let notifications = JSON.parse(localStorage.getItem('notifications')) || [];
                notifications.push(notif);
                localStorage.setItem('notifications', JSON.stringify(notifications));
            }
        });
    }
}

setInterval(() => {
    const today = new Date();
    const day = today.getDay();
    const hour = today.getHours();
    if ((day === 6 || day === 0) && hour === 8) {
        checkWeekendReminder();
    }
}, 3600000);

// =========================================================================
// AI PHÂN LOẠI RÁC
// =========================================================================

let modelAI = null;
let isVideoRunning = false;
let videoElement = null;
let animationFrameId = null;

const trashDictionary = {
    'water bottle': { name: 'Chai nước nhựa', cat: '♻️ RÁC TÁI CHẾ (Rửa sạch, ép xẹp trước khi bỏ thùng)' },
    'pop bottle': { name: 'Chai nước ngọt nhựa', cat: '♻️ RÁC TÁI CHẾ (Rửa sạch, ép xẹp trước khi bỏ thùng)' },
    'beer bottle': { name: 'Chai bia / Chai thủy tinh', cat: '♻️ RÁC TÁI CHẾ (Tránh làm vỡ gây nguy hiểm)' },
    'wine bottle': { name: 'Chai rượu thủy tinh', cat: '♻️ RÁC TÁI CHẾ (Tránh làm vỡ gây nguy hiểm)' },
    'plastic bag': { name: 'Túi nilon sạch', cat: '♻️ RÁC TÁI CHẾ (Gom gọn lại để tái chế)' },
    'carton': { name: 'Thùng giấy / Hộp Carton', cat: '♻️ RÁC TÁI CHẾ (Gấp phẳng để tiết kiệm diện tích)' },
    'packet': { name: 'Vỏ hộp giấy / Gói giấy', cat: '♻️ RÁC TÁI CHẾ' },
    'notebook': { name: 'Sách vở cũ / Giấy vụn', cat: '♻️ RÁC TÁI CHẾ' },
    'envelope': { name: 'Bao thư / Giấy văn phòng', cat: '♻️ RÁC TÁI CHẾ' },
    'tin can': { name: 'Lon nhôm / Lon nước ngọt', cat: '♻️ RÁC TÁI CHẾ (Có giá trị thu mua cao)' },
    'banana': { name: 'Quả chuối / Vỏ chuối', cat: '🍂 RÁC HỮU CƠ (Phân hủy làm phân bón)' },
    'apple': { name: 'Quả táo / Lõi táo', cat: '🍂 RÁC HỮU CƠ (Phân hủy làm phân bón)' },
    'orange': { name: 'Quả cam / Vỏ cam', cat: '🍂 RÁC HỮU CƠ' },
    'head of cabbage': { name: 'Rau cải / Gốc rau', cat: '🍂 RÁC HỮU CƠ (Thức ăn thừa, nhà bếp)' },
    'broccoli': { name: 'Súp lơ / Phế phẩm rau', cat: '🍂 RÁC HỮU CƠ' },
    'strawberry': { name: 'Quả dâu tây / Hoa quả hỏng', cat: '🍂 RÁC HỮU CƠ' },
    'meat': { name: 'Thịt thừa / Xương vụn', cat: '🍂 RÁC HỮU CƠ (Đóng kín túi tránh mùi hôi)' }
};

window.addEventListener('DOMContentLoaded', async () => {
    videoElement = document.getElementById('webcam');
    const loadingStatus = document.getElementById('ai-loading-status');
    if(!loadingStatus) return; 
    try {
        modelAI = await mobilenet.load();
        loadingStatus.innerText = "✅ AI đã sẵn sàng! Hãy bật Camera.";
        loadingStatus.style.background = "rgba(0, 184, 148, 0.15)";
        setTimeout(() => loadingStatus.style.display = 'none', 1500);
    } catch (error) {
        console.error("Không thể tải mô hình AI:", error);
        loadingStatus.innerText = "❌ Lỗi tải AI. Kiểm tra kết nối mạng!";
        loadingStatus.style.background = "rgba(214, 48, 49, 0.9)";
    }
});

async function toggleCamera() {
    if (!modelAI) return alert("Vui lòng đợi mô hình AI tải xong trong giây lát!");
    const btn = document.getElementById('btn-toggle-cam');

    if (isVideoRunning) {
        isVideoRunning = false;
        btn.innerText = "📷 Bật Camera Quét Rác";
        btn.style.background = "linear-gradient(135deg, #00b894 0%, #00cec9 100%)";
        if (videoElement.srcObject) {
            videoElement.srcObject.getTracks().forEach(track => track.stop());
        }
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
        document.getElementById('ai-object-name').innerText = "Chưa phát hiện";
        document.getElementById('ai-confidence').innerText = "Độ tin cậy: 0%";
        document.getElementById('ai-trash-category').innerText = "Chưa xác định";
    } else {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'environment', width: 320, height: 240 }
            });
            videoElement.srcObject = stream;
            isVideoRunning = true;
            btn.innerText = "🛑 Tắt Camera";
            btn.style.background = "linear-gradient(135deg, #d63031 0%, #ff7675 100%)";
            predictLoop();
        } catch (err) {
            console.error("Lỗi truy cập Camera:", err);
            alert("Hệ thống không thể truy cập Camera. Vui lòng chạy web bằng môi trường server (localhost) và cấp quyền Camera!");
        }
    }
}

async function predictLoop() {
    if (!isVideoRunning) return;
    const predictions = await modelAI.classify(videoElement);
    if (predictions && predictions.length > 0) {
        const topResult = predictions[0];
        const englishName = topResult.className.toLowerCase();
        const score = Math.round(topResult.probability * 100);
        let matchKey = Object.keys(trashDictionary).find(key => englishName.includes(key));
        if (matchKey && score > 35) {
            const trashInfo = trashDictionary[matchKey];
            document.getElementById('ai-object-name').innerText = trashInfo.name;
            document.getElementById('ai-confidence').innerText = `Độ tin cậy: ${score}% (Đã khớp mẫu)`;
            document.getElementById('ai-trash-category').innerText = trashInfo.cat;
        } else {
            document.getElementById('ai-object-name').innerText = topResult.className.split(',')[0];
            document.getElementById('ai-confidence').innerText = `Độ tin cậy: ${score}%`;
            if (englishName.includes('paper') || englishName.includes('box') || englishName.includes('cup') || englishName.includes('glass') || englishName.includes('can')) {
                document.getElementById('ai-trash-category').innerText = "♻️ RÁC TÁI CHẾ (Dự đoán từ cụm từ gốc)";
            } else if (englishName.includes('food') || englishName.includes('fruit') || englishName.includes('vegetable') || englishName.includes('dish')) {
                document.getElementById('ai-trash-category').innerText = "🍂 RÁC HỮU CƠ (Dự đoán từ cụm từ gốc)";
            } else {
                document.getElementById('ai-trash-category').innerText = "🗑️ RÁC CÒN LẠI / VÔ CƠ (Cho vào thùng rác sinh hoạt tổng hợp)";
            }
        }
    }
    animationFrameId = requestAnimationFrame(predictLoop);
}
// =========================================================================
// HÀM ĐIỀU KHIỂN HƯỚNG DẪN SỬ DỤNG
// =========================================================================

function openGuide() {
    const guideSection = document.getElementById('guide-section');
    if (guideSection) {
        guideSection.classList.remove('hidden');
        guideSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Đóng các phần khác nếu đang mở
        document.querySelectorAll('.modal-overlay:not(.hidden)').forEach(el => {
            el.classList.add('hidden');
        });
    }
}

function closeGuide() {
    const guideSection = document.getElementById('guide-section');
    if (guideSection) {
        guideSection.classList.add('hidden');
    }
}

// Thêm sự kiện cho các mục trong mục lục để cuộn mượt
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.toc-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Thêm sự kiện toggle cho các mục troubleshooting
    document.querySelectorAll('.ts-header').forEach(header => {
        header.style.cursor = 'pointer';
        header.addEventListener('click', function() {
            const body = this.nextElementSibling;
            if (body) {
                if (body.style.display === 'none') {
                    body.style.display = 'block';
                } else {
                    body.style.display = 'none';
                }
            }
        });
        // Mặc định hiển thị
        const body = header.nextElementSibling;
        if (body) body.style.display = 'block';
    });
});
// =========================================================================
// CHAT AI - TRỢ LÝ RÁC XANH
// =========================================================================

// Kiến thức cơ sở của AI
const trashKnowledge = {
    // Phân loại rác
    'phân loại rác': {
        keywords: ['phân loại', 'cách phân loại', 'loại rác', 'nhóm rác'],
        response: `♻️ HƯỚNG DẪN PHÂN LOẠI RÁC CƠ BẢN:

🟢 RÁC TÁI CHẾ (Thùng màu xanh lá):
• Chai nhựa, lọ nhựa (rửa sạch, ép xẹp)
• Giấy, bìa carton, sách báo cũ
• Lon nhôm, hộp sắt, đồ kim loại
• Chai thủy tinh (tránh làm vỡ)

🟡 RÁC HỮU CƠ (Thùng màu nâu):
• Thức ăn thừa, rau củ hỏng
• Vỏ trái cây, bã trà, bã cà phê
• Lá cây, cành nhỏ

🔴 RÁC CÒN LẠI/VÔ CƠ (Thùng màu đen):
• Túi nilon bẩn, màng bọc thực phẩm
• Tã lót, băng vệ sinh
• Đồ gốm sứ vỡ, bóng đèn hỏng
• Xốp, mút không tái chế

💡 MẸO: Rửa sạch rác tái chế trước khi bỏ vào thùng để tăng hiệu quả tái chế!`
    },
    
    'rác tái chế': {
        keywords: ['tái chế', 'recycle', 'rác tái chế', 'thùng xanh'],
        response: `♻️ RÁC TÁI CHẾ - NHỮNG ĐIỀU CẦN BIẾT:

✅ Những vật dụng có thể tái chế:
• Chai nhựa PET (số 1), HDPE (số 2)
• Lon nhôm, lon sắt
• Giấy, bìa carton, báo cũ
• Chai thủy tinh (màu xanh, nâu, trắng)

❌ KHÔNG tái chế được:
• Túi nilon bẩn, màng co
• Hộp xốp đựng thức ăn
• Cốc nhựa dùng 1 lần bẩn

📝 QUY TRÌNH TÁI CHẾ:
1. Rửa sạch đồ tái chế
2. Phân loại theo chất liệu
3. Ép xẹp để tiết kiệm không gian
4. Bỏ vào thùng rác tái chế

🌍 Tác dụng: Giảm 60% lượng rác thải ra môi trường!`
    },
    
    'rác hữu cơ': {
        keywords: ['hữu cơ', 'thức ăn thừa', 'rác nhà bếp', 'kompost', 'phân bón'],
        response: `🍂 RÁC HỮU CƠ - BIẾN RÁC THÀNH TÀI NGUYÊN:

🌱 Những loại rác hữu cơ:
• Thức ăn thừa (cơm, rau, thịt, cá)
• Vỏ trái cây (chuối, cam, táo)
• Bã trà, bã cà phê
• Rau củ hỏng, lá cây

💡 LỢI ÍCH:
• Làm phân bón hữu cơ cho cây
• Giảm 30% rác thải chôn lấp
• Tiết kiệm chi phí xử lý rác

⚠️ LƯU Ý:
• Không bỏ rác hữu cơ cùng rác tái chế
• Đậy kín túi để tránh mùi hôi
• Có thể ủ kompost tại nhà

🏡 Ủ KHOMPOST TẠI NHÀ:
Lớp xen kẽ: rác hữu cơ → đất → rác hữu cơ → đất
Ủ trong 2-3 tháng sẽ có phân bón sạch!`
    },
    
    'rác vô cơ': {
        keywords: ['vô cơ', 'rác còn lại', 'không tái chế', 'thùng đen'],
        response: `🗑️ RÁC VÔ CƠ/CÒN LẠI - XỬ LÝ ĐÚNG CÁCH:

⛔ NHÓM RÁC NÀY BAO GỒM:
• Túi nilon bẩn, màng bọc thực phẩm
• Tã lót, băng vệ sinh đã dùng
• Đồ gốm sứ vỡ, bóng đèn hỏng
• Xốp, mút, cao su không tái chế
• Khẩu trang y tế đã dùng

⚠️ XỬ LÝ ĐÚNG:
• Cho vào túi kín, buộc chặt
• Bỏ đúng thùng rác màu đen
• Không trộn lẫn với rác tái chế

🔬 Vì sao KHÔNG tái chế được?
• Bị dính bẩn, không thể làm sạch
• Vật liệu hỗn hợp khó tách rời
• Chi phí tái chế cao hơn giá trị

🌍 Hãy giảm thiểu rác vô cơ bằng cách hạn chế dùng nhựa dùng 1 lần!`
    },
    
    'điểm xanh': {
        keywords: ['điểm xanh', 'green points', 'đổi thưởng', 'tích điểm'],
        response: `🌿 ĐIỂM XANH - PHẦN THƯỞNG CHO NGƯỜI SỐNG XANH:

📊 CÁCH TÍCH ĐIỂM:
• Phân loại rác đúng cách: +10 đến +30 điểm
• Báo cáo rác hàng tuần: +10 điểm
• Hoàn thành đơn thu gom (nhân viên): +15 điểm
• Gửi khiếu nại hữu ích: +5 điểm

🎁 ĐỔI THƯỞNG:
• 50 điểm → Voucher 50.000đ
• 100 điểm → Cây xanh mini
• 150 điểm → Giảm 100.000đ phí QLCC
• 200 điểm → Bộ dụng cụ tái chế

📈 MẸO TĂNG ĐIỂM:
• Chọn đúng nhóm rác tái chế được ưu tiên
• Báo cáo đều đặn mỗi tuần
• Giữ gìn vệ sinh chung cư

🌟 Công dân Xanh Xuất Sắc: Tích lũy 1000 điểm/năm!`
    },
    
    'nạp tiền': {
        keywords: ['nạp tiền', 'nạp ví', 'ví điện tử', 'thanh toán', 'momo', 'zalopay', 'vnpay', 'vietqr'],
        response: `💰 CÁCH NẠP TIỀN VÀO VÍ:

📱 Các phương thức thanh toán hỗ trợ:
1. 💜 MoMo
2. 💙 ZaloPay
3. 💳 VNPay
4. 📲 VietQR

📋 CÁC BƯỚC NẠP TIỀN:
1. Nhấn nút "Quản lý ví" trên thanh công cụ
2. Chọn "Nạp tiền vào ví" (phím 1)
3. Nhập số tiền muốn nạp (tối thiểu 10.000đ)
4. Chọn phương thức thanh toán
5. Quét mã QR và xác nhận

⏰ Thời gian xử lý: 1-2 phút
💳 Hạn mức tối đa: 50.000.000đ/ngày
🔒 Bảo mật: Mã hóa SSL 256-bit

❗ Lưu ý: Giao dịch sẽ được ghi nhận trong lịch sử ví của bạn!`
    },
    
    'khiếu nại': {
        keywords: ['khiếu nại', 'phản ánh', 'góp ý', 'feedback', 'đính kèm ảnh'],
        response: `📢 HƯỚNG DẪN GỬI KHIẾU NẠI:

📝 Nội dung khiếu nại:
• Nhân viên không đến lấy rác đúng giờ
• Rác đổ vương vãi ra hành lang
• Thiếu thùng rác tại khu vực sinh hoạt
• Mùi hôi từ khu tập kết rác

🖼️ Đính kèm hình ảnh:
• Hỗ trợ định dạng: JPG, PNG, GIF
• Tối đa 3 ảnh, mỗi ảnh ≤ 5MB
• Ảnh rõ nét, có thể zoom để xem chi tiết

📋 QUY TRÌNH XỬ LÝ:
1. Cư dân gửi khiếu nại kèm ảnh
2. Admin tiếp nhận và xem xét
3. Đánh dấu "Đã giải quyết" khi xong
4. Cư dân nhận thông báo kết quả

⏱️ Thời gian xử lý: Trong vòng 24h
⭐ Điểm thưởng: +5 Điểm Xanh cho khiếu nại hữu ích!`
    },
    
    'báo cáo rác': {
        keywords: ['báo cáo', 'khai báo', 'thu gom', 'báo rác', 'gửi báo cáo'],
        response: `📋 HƯỚNG DẪN BÁO CÁO RÁC HÀNG TUẦN:

1️⃣ BƯỚC 1: PHÂN LOẠI RÁC
• Tách riêng: tái chế, hữu cơ, vô cơ
• Rửa sạch đồ tái chế

2️⃣ BƯỚC 2: KHAI BÁO TRÊN HỆ THỐNG
• Vào mục "Khai Báo Phân Loại Rác Tuần Này"
• Chọn nhóm rác chính của bạn
• Nhấn "Gửi Yêu Cầu Thu Gom Tận Nhà"

3️⃣ BƯỚC 3: CHỜ NHÂN VIÊN ĐẾN
• Nhân viên sẽ đến theo lộ trình tối ưu
• Có thể theo dõi trên bản đồ

🌟 LỢI ÍCH:
• Nhận Điểm Xanh (10-30 điểm)
• Được thu gom tận nhà
• Góp phần bảo vệ môi trường

⚠️ LƯU Ý: Nếu không báo cáo 3 tuần liên tiếp, bạn sẽ bị phạt 500.000đ!`
    },
    
    'môi trường': {
        keywords: ['môi trường', 'ô nhiễm', 'biến đổi khí hậu', 'bảo vệ môi trường', 'xanh'],
        response: `🌍 SỐNG XANH - BẢO VỆ MÔI TRƯỜNG:

📊 THỰC TRẠNG:
• Mỗi năm có 8 triệu tấn rác thải nhựa ra biển
• Rác thải đô thị tăng 10% mỗi năm
• Việt Nam đứng top 5 nước xả rác nhựa

💚 HÀNH ĐỘNG NHỎ - Ý NGHĨA LỚN:
✅ Tại nhà:
• Phân loại rác đúng cách
• Hạn chế túi nilon
• Tái sử dụng chai lọ

✅ Tại khu chung cư:
• Báo cáo rác hàng tuần
• Tham gia các phong trào xanh
• Không xả rác bừa bãi

✅ Với cộng đồng:
• Tuyên truyền lối sống xanh
• Tố cáo hành vi gây ô nhiễm
• Ủng hộ sản phẩm tái chế

🌟 MỤC TIÊU: Giảm 50% rác thải nhựa trong 5 năm tới!

"Hãy bảo vệ môi trường như bảo vệ ngôi nhà của chính mình!"`
    },
    
    'chào': {
        keywords: ['chào', 'xin chào', 'hello', 'hi', 'hey'],
        response: `👋 Xin chào! Tôi là Trợ lý Rác Xanh.

Tôi có thể giúp bạn:
• 📖 Hướng dẫn phân loại rác
• ♻️ Tìm hiểu về tái chế
• 🌱 Mẹo sống xanh hàng ngày
• 💰 Cách nạp tiền và đổi Điểm Xanh
• 📢 Cách gửi khiếu nại

Hãy hỏi tôi bất cứ điều gì bạn muốn biết nhé! 😊`
    },
    
    'cảm ơn': {
        keywords: ['cảm ơn', 'thank', 'thanks', 'tks'],
        response: `🥰 Rất vui được giúp đỡ bạn!

Hãy tiếp tục chung tay bảo vệ môi trường. 
Mỗi hành động nhỏ của bạn đều có ý nghĩa lớn với hành tinh này.

💚 SỐNG XANH - SỐNG KHỎE - SỐNG VUI!

Còn điều gì tôi có thể giúp bạn không? 😊`
    },
    
    'default': {
        response: `🤔 Tôi chưa có thông tin cụ thể về câu hỏi này.

📚 Tôi có thể giúp bạn với các chủ đề:
• Cách phân loại rác đúng cách
• Rác nào tái chế được
• Điểm Xanh và cách đổi thưởng
• Nạp tiền vào ví điện tử
• Gửi khiếu nại và phản ánh
• Báo cáo rác hàng tuần
• Mẹo sống xanh bảo vệ môi trường

💡 Hãy thử hỏi lại với từ khóa rõ ràng hơn nhé!`
    }
};

// Hàm tìm câu trả lời phù hợp nhất
function findBestResponse(question) {
    const q = question.toLowerCase().trim();
    
    // Kiểm tra từng kiến thức
    for (const [key, data] of Object.entries(trashKnowledge)) {
        if (key === 'default') continue;
        
        // Kiểm tra từ khóa chính
        if (q.includes(key)) {
            return data.response;
        }
        
        // Kiểm tra từ khóa phụ
        for (const keyword of data.keywords) {
            if (q.includes(keyword)) {
                return data.response;
            }
        }
    }
    
    // Fallback
    return trashKnowledge.default.response;
}

// Gửi tin nhắn chat
function sendChatMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Thêm tin nhắn của user
    addMessageToChat('user', message);
    input.value = '';
    
    // Hiển thị typing indicator
    showTypingIndicator();
    
    // Xử lý phản hồi
    setTimeout(() => {
        removeTypingIndicator();
        
        const response = findBestResponse(message);
        addMessageToChat('bot', response);
        
        // Tự động cuộn xuống
        scrollToBottom();
    }, 600 + Math.random() * 400); // Random để tự nhiên hơn
}

// Thêm tin nhắn vào chat
function addMessageToChat(sender, content) {
    const container = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}`;
    
    const avatar = sender === 'bot' ? 'fa-robot' : 'fa-user';
    const avatarBg = sender === 'bot' ? '#6c5ce7' : '#00b894';
    
    // Xử lý nội dung: chuyển đổi xuống dòng
    const formattedContent = content.replace(/\n/g, '<br>');
    
    messageDiv.innerHTML = `
        <div class="chat-avatar" style="background: ${avatarBg};">
            <i class="fa-solid ${avatar}"></i>
        </div>
        <div class="chat-bubble">
            ${formattedContent}
        </div>
    `;
    
    container.appendChild(messageDiv);
    scrollToBottom();
}

// Hiển thị typing indicator
function showTypingIndicator() {
    const container = document.getElementById('chat-messages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'chat-message bot';
    typingDiv.id = 'typing-indicator';
    typingDiv.innerHTML = `
        <div class="chat-avatar" style="background: #6c5ce7;">
            <i class="fa-solid fa-robot"></i>
        </div>
        <div class="chat-bubble">
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    container.appendChild(typingDiv);
    scrollToBottom();
}

// Xóa typing indicator
function removeTypingIndicator() {
    const typing = document.getElementById('typing-indicator');
    if (typing) {
        typing.remove();
    }
}

// Cuộn xuống cuối chat
function scrollToBottom() {
    const container = document.getElementById('chat-messages');
    container.scrollTop = container.scrollHeight;
}

// Thêm một số câu hỏi gợi ý
function addSuggestionButtons() {
    const container = document.querySelector('.chat-input-area');
    if (!container) return;
    
    const suggestions = [
        'Phân loại rác thế nào?',
        'Rác tái chế gồm những gì?',
        'Cách tích Điểm Xanh?',
        'Nạp tiền ví ra sao?',
        'Gửi khiếu nại như thế nào?'
    ];
    
    const suggestionDiv = document.createElement('div');
    suggestionDiv.className = 'chat-suggestions';
    suggestionDiv.style.cssText = `
        display: flex;
        gap: 8px;
        padding: 8px 20px;
        flex-wrap: wrap;
        background: #f1f5f9;
        border-bottom: 1px solid #e2e8f0;
    `;
    
    suggestions.forEach(text => {
        const btn = document.createElement('button');
        btn.textContent = text;
        btn.style.cssText = `
            padding: 4px 12px;
            background: white;
            border: 1px solid #cbd5e1;
            border-radius: 20px;
            font-size: 0.75rem;
            color: #475569;
            cursor: pointer;
            transition: all 0.2s;
        `;
        btn.onmouseover = () => {
            btn.style.borderColor = '#6c5ce7';
            btn.style.color = '#6c5ce7';
            btn.style.background = '#f8f6ff';
        };
        btn.onmouseout = () => {
            btn.style.borderColor = '#cbd5e1';
            btn.style.color = '#475569';
            btn.style.background = 'white';
        };
        btn.onclick = () => {
            document.getElementById('chat-input').value = text;
            sendChatMessage();
        };
        suggestionDiv.appendChild(btn);
    });
    
    container.parentNode.insertBefore(suggestionDiv, container);
}

// Khởi tạo khi DOM load
document.addEventListener('DOMContentLoaded', function() {
    // Thêm các nút gợi ý
    setTimeout(addSuggestionButtons, 500);
});

// Export để sử dụng
window.sendChatMessage = sendChatMessage;
window.addMessageToChat = addMessageToChat;
