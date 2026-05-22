// 1. Khởi tạo khi trang web sẵn sàng
document.addEventListener("DOMContentLoaded", () => {
    checkUser();
    fetchPodcasts("English for beginners"); // Tìm mặc định khi vừa vào
});

// 2. Kiểm tra User đã đăng nhập chưa
function checkUser() {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser) {
        usernameSpan.textContent = currentUser.username;
    }
}

// 3. Đăng xuất
document.getElementById("user-btn").addEventListener("click", () => {
    const logout = confirm("Bạn muốn đăng xuất?");
    if (logout) {
        localStorage.removeItem("currentUser");
        window.location.href = "login.html";
    }
});