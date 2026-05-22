const form = document.querySelector("#registerForm"); // Dùng ID registerForm cho chính xác

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // 1. Kiểm tra các điều kiện (Validation)
  const lower = /[a-z]/;
  const upper = /[A-Z]/;
  const number = /[0-9]/;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!emailPattern.test(email)) {
    alert("Email không đúng định dạng!");
    return;
  } 
  if (username.length < 6) {
    alert("Tên người dùng phải có ít nhất 6 ký tự!");
    return;
  }
  if (password.length < 8) {
    alert("Mật khẩu phải có ít nhất 8 ký tự!");
    return;
  }
  if (!lower.test(password) || !upper.test(password) || !number.test(password)) {
    alert("Mật khẩu phải bao gồm chữ hoa, chữ thường và số!");
    return;
  }

  // 2. Xử lý lưu trữ
  // Lấy danh sách cũ, nếu không có thì tạo mảng rỗng 
  const users = JSON.parse(localStorage.getItem("users")) || [];

  //2.1 Kiểm tra xem email đã tồn tại chưa
  const isExisted = users.some(user => user.email === email);
  if (isExisted) {
    alert("Email này đã được đăng ký rồi!");
    return;
  }

  //23 Thêm user mới vào mảng (Luôn luôn là Object)
  users.push({
    username: username,
    email: email,
    password: password
  });

  //3 Lưu lại vào LocalStorage
  localStorage.setItem("users", JSON.stringify(users));

  alert("Đăng ký thành công! Đang chuyển đến trang đăng nhập.");
  window.location.href = "./login.html";
});