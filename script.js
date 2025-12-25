// --- DỮ LIỆU ĐỒNG NAI (ĐÃ CẬP NHẬT TÊN ẢNH THEO YÊU CẦU) ---
const database = [
    { cat: "Nature", target: "grid-nature", icon: "fa-tree", name: "Nam Cát Tiên", img: "cattien.jpg", wiki: "https://vi.wikipedia.org/wiki/Vườn_quốc_gia_Nam_Cát_Tiên", desc: "Khu dự trữ sinh quyển thế giới với thảm thực vật rừng mưa nhiệt đới vô cùng phong phú và đa dạng." },
    { cat: "Nature", target: "grid-nature", icon: "fa-mountain-sun", name: "Đá Ba Chồng", img: "bachong.jpg", wiki: "https://vi.wikipedia.org/wiki/Đá_Ba_Chồng", desc: "Ba khối đá khổng lồ xếp chồng lên nhau kỳ diệu tại Định Quán, một biểu tượng của thiên nhiên Đồng Nai." },
    { cat: "Nature", target: "grid-nature", icon: "fa-water", name: "Hồ Trị An", img: "hotrian.jpg", wiki: "https://vi.wikipedia.org/wiki/Hồ_Trị_An", desc: "Hồ nước nhân tạo lớn nhất miền Nam, điểm đến tuyệt vời để cắm trại và ngắm hoàng hôn rực rỡ." },
    
    { cat: "Culture", target: "grid-culture", icon: "fa-scroll", name: "Văn Miếu Trấn Biên", img: "vanmieu.jpg", wiki: "https://vi.wikipedia.org/wiki/Văn_Miếu_Trấn_Biên", desc: "Biểu tượng truyền thống hiếu học và tinh thần văn hóa của phương Nam từ thời khai hoang." },
    { cat: "Culture", target: "grid-culture", icon: "fa-archway", name: "Mộ Cự Thạch Hàng Gòn", img: "mo.jpg", wiki: "https://vi.wikipedia.org/wiki/Mộ_cự_thạch_Hàng_Gòn", desc: "Di tích quốc gia đặc biệt với kiến trúc mộ đá khổng lồ ẩn chứa nhiều bí ẩn lịch sử." },
    { cat: "Culture", target: "grid-culture", icon: "fa-paint-roller", name: "Làng gốm Biên Hòa", img: "gom.jpg", wiki: "https://vi.wikipedia.org/wiki/Gốm_Biên_Hòa", desc: "Nổi tiếng với men xanh đồng đặc trưng và kỹ thuật chế tác tinh xảo tồn tại hơn 300 năm." },

    { cat: "Food", target: "grid-food", icon: "fa-lemon", name: "Bưởi Tân Triều", img: "buoi.jpg", wiki: "https://vi.wikipedia.org/wiki/Bưởi_Tân_Triều", desc: "Đặc sản nức tiếng vùng cù lao với vị ngọt thanh đậm đà, quà tặng không thể thiếu khi ghé thăm." },
    { cat: "Food", target: "grid-food", icon: "fa-fish-fins", name: "Gỏi cá Biên Hòa", img: "goi.jpg", wiki: "https://vi.wikipedia.org/wiki/Biên_Hòa", desc: "Món ngon sông nước kết hợp tinh tế giữa cá tươi và hàng chục loại rau rừng đặc hữu." },
    { cat: "Food", target: "grid-food", icon: "fa-drumstick-bite", name: "Gà hấp bưởi", img: "ga.jpg", wiki: "https://vi.wikipedia.org/wiki/Bưởi_Tân_Triều", desc: "Sự hòa quyện sáng tạo giữa gà thả vườn dai ngọt và hương thơm nồng nàn từ vỏ bưởi Tân Triều." }
];

// --- HÀM HIỂN THỊ THẺ ---
function render() {
    ["grid-nature", "grid-culture", "grid-food"].forEach(id => document.getElementById(id).innerHTML = '');
    database.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.onclick = () => window.open(item.wiki, '_blank');
        card.innerHTML = `
            <div class="card-icon-overlay"><i class="fa-solid ${item.icon}"></i></div>
            <img class="card-img" src="${item.img}" alt="${item.name}">
            <div class="card-info">
                <span class="tag">${item.cat}</span>
                <h3>${item.name}</h3>
                <p>${item.desc}</p>
            </div>
        `;
        document.getElementById(item.target).appendChild(card);
    });
}

// --- TÌM KIẾM ---
document.getElementById('search-input').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    document.querySelectorAll('.card').forEach(card => {
        const name = card.querySelector('h3').innerText.toLowerCase();
        card.style.display = name.includes(term) ? 'block' : 'none';
    });
});

// --- HIỆU ỨNG 3D VÀ CUỘN TRANG (SCROLLYTELLING) ---
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('webgl-background'), alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);

const geo = new THREE.BufferGeometry();
const pos = new Float32Array(4000 * 3);
for(let i = 0; i < 12000; i++) pos[i] = (Math.random() - 0.5) * 15;
geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
const particles = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0x00ffcc, size: 0.015, transparent: true, opacity: 0.5 }));
scene.add(particles);

camera.position.z = 5;

// Camera bay xuyên qua các hạt khi cuộn chuột
gsap.registerPlugin(ScrollTrigger);
gsap.to(camera.position, {
    z: 1, 
    scrollTrigger: {
        trigger: "main",
        start: "top top",
        end: "bottom bottom",
        scrub: 1
    }
});

function animate() {
    requestAnimationFrame(animate);
    particles.rotation.y += 0.001;
    renderer.render(scene, camera);
}
animate();
render();