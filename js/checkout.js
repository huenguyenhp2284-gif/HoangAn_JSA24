 // 1. Kiểm tra User đã đăng nhập chưa
function checkUser() {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser) {
        usernameSpan.textContent = currentUser.username;
    }
}

// 2. Đăng xuất
document.getElementById("user-btn").addEventListener("click", () => {
    const logout = confirm("Bạn muốn đăng xuất?");
    if (logout) {
        localStorage.removeItem("currentUser");
        window.location.href = "login.html";
    }
});
 // 4. Lấy dữ liệu sản phẩm đã chọn từ localStorage
        const product = JSON.parse(localStorage.getItem("selectedProduct"));

        // Nếu không có sản phẩm nào do khách tự ý vào link, đuổi về trang write.html
        if (!product) {
            window.location.href = "write.html";
        } else {
            // 4.1. Đổ dữ liệu sản phẩm vào giao diện
            const summaryDiv = document.getElementById("product-summary");
            const priceSpan = document.getElementById("total-price");
            const qrDiv = document.getElementById("qrcode");

            summaryDiv.innerHTML = `
                <img src="${product.image}" alt="${product.title}">
                <div class="product-info">
                    <h3>${product.title}</h3>
                    <p>Thể loại: ${product.category || 'Sách học kỹ năng'}</p>
                </div>
            `;

            priceSpan.textContent = `$${product.price}`;

            // Tạo mã QR động dựa trên tên sách và giá tiền
            const qrData = `Pay_RememberEnglish_BookID_${product.id}_Amount_${product.price}`;
            qrDiv.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(qrData)}" alt="QR Code">`;
        }

        // 4.2. Xử lý sự kiện khi bấm nút xác nhận chuyển khoản
        document.getElementById("btn-confirm").onclick = function() {
            // Hiện popup chúc mừng thành công
            document.getElementById("success-overlay").classList.add("active");
            // Xóa sản phẩm khỏi giỏ hàng sau khi thanh toán xong
            localStorage.removeItem("selectedProduct");
        };