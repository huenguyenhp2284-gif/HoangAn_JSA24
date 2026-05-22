const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.length === 0) {
    alert("No user found");
    return;
  }

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  const existingUser = users.find(
    (u) => u.email === email && u.password === password
  );

  if (existingUser) {
    localStorage.setItem("currentUser", JSON.stringify(existingUser));
    alert("Đăng nhập thành công !");
    location.href = "./index.html";
  } else {
    alert("Email sai hoặc mật khẩu sai");
  }
});
