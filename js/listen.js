const PODCAST_API = "https://listen-api.listennotes.com/api/v2/search";
const PODCAST_KEY = "5767c088b7b841c080e9f5f2251ad843"; // Key 

let currentPlaylist = [];
let currentIndex = 0;

const audio = document.getElementById('main-audio');
const playBtn = document.getElementById('play-btn');
const playIcon = document.getElementById('play-icon');
const searchInput = document.getElementById('search-input');
const usernameSpan = document.getElementById("username");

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

// 4. Lấy dữ liệu liesn từ API
async function fetchPodcasts(query) {
    try {
        const url = `${PODCAST_API}?q=${encodeURIComponent(query)}&type=episode&language=English`;
        const response = await fetch(url, {
            headers: { "X-ListenAPI-Key": PODCAST_KEY }
        });
        const data = await response.json();
        
        if (data.results && data.results.length > 0) {
            currentPlaylist = data.results;
            renderPodcasts(currentPlaylist);
        } else {
            document.getElementById('podcast-list').innerHTML = "<p>Không tìm thấy bài nghe nào.</p>";
        }
    } catch (err) {
        console.error("Lỗi API:", err);
        document.getElementById('podcast-list').innerHTML = "<p>Lỗi kết nối API.</p>";
    }
}

// 5. Hiển thị liesn ra giao diện
function renderPodcasts(podcasts) {
    const list = document.getElementById('podcast-list');
    list.innerHTML = "";

    podcasts.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${item.image}" alt="Cover">
            <h3>${item.title_original}</h3>
            <p>${item.podcast.title_original}</p>
        `;
        card.onclick = () => playTrack(index);
        list.appendChild(card);
    });
}

// 6. Phát bài đã chọn
function playTrack(index) {
    currentIndex = index;
    const track = currentPlaylist[index];

    // Cập nhật UI thanh Player
    document.getElementById('player-img').src = track.image;
    document.getElementById('player-title').innerText = track.title_original;
    document.getElementById('player-artist').innerText = track.podcast.title_original;

    // Gán nhạc và chạy
    audio.src = track.audio;
    audio.play();
    playIcon.className = "fas fa-pause";
}

// 7. Nút Play/Pause điều khiển
playBtn.onclick = () => {
    if (audio.paused) {
        audio.play();
        playIcon.className = "fas fa-pause";
    } else {
        audio.pause();
        playIcon.className = "fas fa-play";
    }
};

// 8. Bài tiếp theo và Bài trước đó
document.getElementById('next-btn').onclick = () => {
    currentIndex = (currentIndex + 1) % currentPlaylist.length;
    playTrack(currentIndex);
};

document.getElementById('prev-btn').onclick = () => {
    currentIndex = (currentIndex - 1 + currentPlaylist.length) % currentPlaylist.length;
    playTrack(currentIndex);
};

// 9. Chỉnh âm lượng
document.getElementById('volume-slider').oninput = (e) => {
    audio.volume = e.target.value;
};

// 10. Tìm kiếm khi nhấn Enter
searchInput.onkeypress = (e) => {
    if (e.key === 'Enter') {
        fetchPodcasts(searchInput.value);
    }
};