// Khai báo các phần tử HTML
const usernameSpan = document.getElementById("username");
const productList = document.getElementById("product-list");
const detailDiv = document.getElementById("product-detail");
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

// 3. DATABASE Sách
const PRODUCTS_DB = [
  { 
    id: 1, 
    title: "Tiếng Anh cho người bắt đầu", 
    price: 100, 
    category: "Book", 
    description: "Hướng dẫn chi tiết cách viết câu từ cơ bản đến nâng cao.", 
    image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg4HKY_UjYULs2PaOTDRhs2ubsZXQoWwEYVKqSa1Ol_gpqRhiW1JphgvzbJ3YfIy5atRC2ZtkI00BapDn-1mA7BABZ3-0uiXtvDNRvL806IX1LhWbObPNnggUPqrlO4-Tk8fxKLHwkYtQ_e07AreBuDH5ZjegdwDZLIC9WGsY3gxNkByPMdF1df4tke4A/s960/tieng-anh-cho-nguoi-bat-dau.jpg" 
  },
  { 
    id: 2, 
    title: "Write in Use", 
    price: 50, 
    category: "Book", 
    description: "Cuốn sách ngữ pháp kinh điển giúp bạn viết đúng cấu trúc.", 
    image: "https://pos.nvncdn.com/fd5775-40602/ps/content/Let-s-Write-2-Viet-Doan-Nang-Cao-Danh-Cho-Hoc-Sinh-Trinh-Do-B1-B2-4.png",

  },
   { 
    id: 3, 
    title: "Tự học tiếng anh gia0 tiếp", 
    price: 67, 
    category: "Book", 
    description: "Từ vựng nâng cấp cho cuộc nói chuyện của bạn.", 
    image: "https://mcbooks.vn/wp-content/uploads/2025/04/Bia-3D-Thang-hang-tieng-Anh-bat-nhanh-co-hoi-thang-tien-Tu-hoc-tieng-Anh-giao-tiep-cho-nguoi-di-lam.jpg",
  },
   { 
    id: 4, 
    title: "Luyện tập writing" , 
    price: 150, 
    category: "Book", 
    description: "Quyển sách này sẽ chỉ bản nhưng thứ bạn cần đẻ bán sách.", 
    image: "https://wiseenglish.edu.vn/wp-content/uploads/2020/12/sach-ielts-writing-review.jpg.webp",
  },
  { 
    id: 5, 
    title: "Combo 3 quyển sách luyện thi write giảm sốc 50%" , 
    price: 300, 
    category: "Book", 
    description: "Luyện ôn write cấp tốc full combo 3 bộ sách từ 500$ còn 300%.", 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxgrCSkdqsdkmLjYb4-9Tpf9TO2Lp-8mW5Zw&s",
  },
  { 
    id: 6, 
    title: "Sách ielts cho bé 12 tuổi" , 
    price: 90, 
    category: "Book", 
    description: "Sách cho bé 12 tuổi mới bắt đầu từ 3.5 lên 4.5.", 
    image: "https://media.zim.vn/642bd2c38d89f0fcc1a15854/cambridge-grammar-for-ielts.jpeg",
  },
  { 
    id: 7, 
    title: "Combo 6 quyển tiếng anh cho bé từ khi còn nhỏ" , 
    price: 67, 
    category: "Book", 
    description: "Combo 6 quyển này giúp bé có thể đọc nói chuyện nhưng từ dơn giỏn và thành thục.", 
    image: "https://babilala.vn/wp-content/uploads/2023/02/e4BsMblHpL1FUms7HeJyiiQBGHkxYur-FhgFPhMPEhPCNa0TCvx1oW3jVBNEN5oaJ24t6LTG5ZjKSnibt3XqBDzh3MGhcFPlivUKPFmkLWLSQWzoLfc_3L8Sc2qER5pdrfSwvF_-SehMnuEItVBiaOc",
  },
  { 
    id: 8, 
    title: "Sách tiếng anh cho bé lớp ba tập 1 " , 
    price: 87, 
    category: "Book", 
    description: "Sách tiếng anh lớp ba học kì 1 giúp bé có thể học tiếng anh theo đúng phương pháp nhà nước", 
    image: "https://bmyc.vn/wp-content/uploads/2024/05/sach-luyen-viet-tieng-anh-cho-be-lop-3.jpg",
  },
  { 
    id: 9, 
    title: "Combo 3 quyển tiếng anh cho người 6.5" , 
    price: 167, 
    category: "Book", 
    description: "Combo 3 quyển tiếng anh cho người 6.5 hoặc 4.5 giúp bạn tạo những tầng nền tảng vững trăc trước khi lên 1 level mới", 
    image: "https://product.hstatic.net/200000830411/product/n-thi-6-5-ielts-va-thanh-thao-tieng-anh-bang-phuong-phap-nghe-doc-dich_c8aa48cb6d5e481b9ff7f8617dd12ca0_grande.jpg",
  },
  { 
    id: 10, 
    title: "Từ vựng học tiếng anh MInd map" , 
    price: 67, 
    category: "Book", 
    description: "sách giúp chúng ta hiểu hon và những từ ta có thể sử dụng hằng ngày ", 
    image :"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9pIbyr2bW45ytNRTlPdKdYml-9ITBM1MPIQ&s.jpg",
  },
  { 
    id: 11, 
    title: "Sách từ vựng chuyện của lĩnh vực khách sạn" , 
    price: 600, 
    category: "Book", 
    description: "Từ vựng nâng cấp cho cuộc nói chuyện của bạn.", 
    image :"https://english4u.com.vn/Uploads/images/s%C3%A1ch%20gt%20trong%20ks(2).JPG"
  },
  { 
    id: 12, 
    title: "Từ vựng theo chủ đề" , 
    price: 100, 
    category: "Book", 
    description: "Từ vựng học theo chủ đề cuọc sống của bạn.", 
    image: "https://sachhoc.com/image/catalog/Sachtienganh/Tuvung/Trau-doi-va-mo-rong-tu-vung-tieng-anh-theo-chu-diem.jpg",
  },
  { 
    id: 13, 
    title: "Tiếng anh không khó" , 
    price: 67, 
    category: "Book", 
    description: "Từ vựng nâng cấp cho cuộc nói chuyện của bạn.", 
    image: "https://tiki.vn/blog/wp-content/uploads/2023/07/chon-sach-co-nguon-goc.jpg",
  },
  { 
    id: 14, 
    title: "Ngữ pháp sử dụng cấu trúc câu trong tiếng anh" , 
    price: 167, 
    category: "Book", 
    description: "Giúp bạn cải thiện phần cấu trúc câu của bài .", 
    image: "https://media.zim.vn/63f43beebbdbbf560e030fdd/tieng-anh-co-ban.jpg",
  },
  { 
    id: 15, 
    title: "Tiếng anh lets Go!" , 
    price: 87, 
    category: "Book", 
    description: "Hành trang chuẩn bị cho bé vào lớp 1.", 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdsFvRG8hOUCM8x1mUrThEGW6W8GDgdHNcrw&s.jpg",
  },
  { 
    id: 16, 
    title: "Siêu trí nhớ từ vựng" , 
    price: 89, 
    category: "Book", 
    description: "Phương pháp giúp bạn nhớ từ vựng.", 
    image: "https://anhletoeic.com/wp-content/uploads/2023/11/sach-hoc-tieng-anh-giao-tiep-6.jpg",
  },
  { 
    id: 17, 
    title: "Combo 9 cuốn của nhà tiếng anh đang giảm giá 10%" , 
    price: 67, 
    category: "Book", 
    description: "Giúp bạn tăng cường ielst của bạn", 
    image: "https://newshop.vn/public/uploads/news/sach-hoc-tu-vung-tieng-anh-hieu-qua-nhat.jpg",
  },
  { 
    id: 18, 
    title: "combo hành trang cho bé vào lớp 1" , 
    price: 607, 
    category: "Book", 
    description: "Hành trng cho be vào lớp 1 .", 
    image: "https://static.edupia.vn/images/news/2024/02/28/-Top-5-Bo-Sach-Tieng-Anh-Lop-1-Tot-Nhat-Cho-Con-Ban.png",
  },
  { 
    id: 19, 
    title: "Nâng cấp từ vựng tiếng anh" , 
    price: 100, 
    category: "Book", 
    description: "Từ vựng nâng cấp cho cuộc nói chuyện của bạn.", 
    image: "https://sachtiengviet.com/cdn/shop/products/24d6f1792a2372c8e9ddaac650120fd0.jpg?v=1680982572.jpg",
  },
  { 
    id: 20, 
    title: "combo tiếng anh lớp 11" , 
    price: 67, 
    category: "Book", 
    description: "hành trang vào tiếng anh lớp 11.", 
    image: "https://newshop.vn/public/uploads/news/top-nhung-cuon-sach-tham-khao-tieng-anh-lop11-min.jpg",
  },
];

// 2. Kiểm tra User
function checkUser() {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser && usernameSpan) {
        usernameSpan.textContent = currentUser.username;
    }
}

// 3. API giả lập
function apiFetch(url) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (url === "/products") return resolve({ json: async () => PRODUCTS_DB });
            const match = url.match(/^\/products\/(\d+)$/);
            if (match) {
                const p = PRODUCTS_DB.find(item => item.id === Number(match[1]));
                return p ? resolve({ json: async () => p }) : reject("Not found");
            }
        }, 300);
    });
}

// 4. Hiện danh sách
async function loadProducts() {
    try {
        const res = await apiFetch("/products");
        const data = await res.json();
        productList.innerHTML = data.map(p => `
            <div class="product-card">
                <img src="${p.image}" alt="${p.title}">
                <div>
                    <h3>${p.title}</h3>
                    <p>Giá: <b>$${p.price}</b></p>
                    <button onclick="showDetail(${p.id})">Xem chi tiết</button>
                </div>
            </div>
        `).join('');
    } catch (e) { productList.innerHTML = "Lỗi tải dữ liệu."; }
}

// 5. Xem chi tiết
async function showDetail(id) {
    detailDiv.innerHTML = "<p style='text-align:center'>Đang tải...</p>";
    try {
        const res = await apiFetch(`/products/${id}`);
        const p = await res.json();
        
        detailDiv.innerHTML = `
            <div class="detail-container">
                <img src="${p.image}" style="width:200px; border-radius:10px;">
                <div>
                    <h2>${p.title}</h2>
                    <p style="color:#e74c3c; font-size:22px; font-weight:bold;">Giá: $${p.price}</p>
                    <p><b>Mô tả:</b> ${p.description}</p>
                    <button class="btn-pay-now" id="pay-btn">💳 Mua ngay & Thanh toán</button>
                </div>
            </div>
        `;
        
        document.getElementById("pay-btn").onclick = () => {
            localStorage.setItem("selectedProduct", JSON.stringify(p));
            window.location.href = "checkout.html";
        };
        detailDiv.scrollIntoView({ behavior: 'smooth' });
    } catch (e) { detailDiv.innerHTML = "Không tìm thấy sản phẩm."; }
}

// Chạy khởi động
checkUser();
loadProducts();