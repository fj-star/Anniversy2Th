const START_DATE = new Date(2024, 4, 19);

const photos = [
    { id: 1, url: 'assets/images/photo1.jpg', caption: 'Kelulusan SMP Kita 🎓', date: '15 Juni 2023' },
    { id: 2, url: 'assets/images/photo2.jpg', caption: 'Teduhnya Kencan Kita 🌿', date: '18 Agustus 2024' },
    { id: 3, url: 'assets/images/photo3.jpg', caption: 'Snap Corner Tirai Emas ✨', date: '30 November 2024' },
    { id: 4, url: 'assets/images/photo4.jpg', caption: 'Gemasnya Filter Lucu 🐶', date: '23 Februari 2025' },
    { id: 5, url: 'assets/images/photo5.jpg', caption: 'Koleksi Fisheye Ceria 👁️', date: '28 Maret 2025' },
    { id: 6, url: 'assets/images/photo6.jpg', caption: 'Gaya Kembar Hijau Zaitun 💚', date: '28 Maret 2025' },
    { id: 7, url: 'assets/images/photo7.jpg', caption: 'Sehari Sebelum Anniversary 🌳', date: '18 Mei 2025' },
    { id: 8, url: 'assets/images/photo8.jpg', caption: 'Koboi Keren Kita 🤠', date: '1 Juni 2025' },
    { id: 9, url: 'assets/images/photo9.jpg', caption: 'Gaya Koboi Paling Kece 😎', date: '1 Juni 2025' },
    { id: 10, url: 'assets/images/photo10.jpg', caption: 'Mirror Selfie Studio Koboi 🪞', date: '1 Juni 2025' },
    { id: 11, url: 'assets/images/photo11.jpg', caption: 'Kejutan Ulang Ulang Ulang Tahun Jihan 🎉', date: '20 Juli 2025' },
    { id: 12, url: 'assets/images/photo12.jpg', caption: 'Lilin Ke-18 Jihan Ulang Ulang Ulang Tahun 🎂', date: '20 Juli 2025' },
    { id: 13, url: 'assets/images/photo13.jpg', caption: 'Detail Cantik Kue Ultah 🦋', date: '20 Juli 2025' },
    { id: 14, url: 'assets/images/photo14.jpg', caption: 'Senyum Manis Lilin Menyala 🕯️', date: '20 Juli 2025' },
    { id: 15, url: 'assets/images/photo15.jpg', caption: 'Gaya Retro Disco Ball 🪩', date: '27 Agustus 2025' },
    { id: 16, url: 'assets/images/photo16.jpg', caption: 'Pose Lucu di Bawah Bola Disko 🤪', date: '27 Agustus 2025' },
    { id: 17, url: 'assets/images/photo17.jpg', caption: 'Tatapan Penuh Cinta 🥰', date: '28 September 2025' },
    { id: 18, url: 'assets/images/photo18.jpg', caption: 'Klasik Piringan Hitam 🎶', date: '28 September 2025' },
    { id: 19, url: 'assets/images/photo19.jpg', caption: 'Kaget Menggemaskan 😮', date: '18 Oktober 2025' },
    { id: 20, url: 'assets/images/photo20.jpg', caption: 'Gaya Gaul Penuh Ceria ✌️', date: '18 Oktober 2025' },
    { id: 21, url: 'assets/images/photo21.jpg', caption: 'Red Curtain Sweet Smile 😊', date: '18 Oktober 2025' },
    { id: 22, url: 'assets/images/photo22.jpg', caption: 'Tawa Lepas Penuh Kebahagiaan 😄', date: '18 Oktober 2025' },
    { id: 23, url: 'assets/images/photo23.jpg', caption: 'Pink Lift Cheek Point 👇', date: '29 November 2025' },
    { id: 24, url: 'assets/images/photo24.jpg', caption: 'Gaya Keren di Lift Pink 😎', date: '29 November 2025' },
    { id: 25, url: 'assets/images/photo25.jpg', caption: 'Seragam Abu-Abu SMA Kita 🏫', date: '29 November 2025' },
    { id: 26, url: 'assets/images/photo26.png', caption: 'Dekapan Hangat Dinding Abu 🩶', date: '15 Desember 2025' },
    { id: 27, url: 'assets/images/photo27.png', caption: 'Sandar Manis & Duck Face 😗', date: '15 Desember 2025' },
    { id: 28, url: 'assets/images/photo28.jpg', caption: 'Senyum Hangat Untukmu 😉', date: '11 Maret 2026' },
    { id: 29, url: 'assets/images/photo29.jpg', caption: 'Buket Bunga Krisan Cantik 💐', date: '11 Maret 2026' },
    { id: 30, url: 'assets/images/photo30.jpg', caption: 'Kelulusan SMA Penuh Warna 🎓', date: '7 Mei 2026' }
];

const playlist = [
    { title: 'Superpowers', artist: 'Daniel Caesar', url: 'assets/music/song3.mp3', image: 'assets/images/photo15.jpg' },
    { title: 'To The Bone', artist: 'Pamungkas', url: 'assets/music/song2.mp3', image: 'assets/images/photo15.jpg' },
    { title: 'Foto Kita Blur', artist: 'sal priadi', url: 'assets/music/song1.mp3', image: 'assets/images/photo15.jpg' }
];

const timelineEvents = [
    { date: '15 Juni 2023', title: 'Hari Kelulusan SMP 🎓', description: 'Hari istimewa kelulusan SMP kita. Kamu terlihat sangat anggun mengenakan kebaya hitam dan aku memakai jas hitam. Momen awal manis yang tidak akan pernah kulupakan.', icon: '🎓', color: '#ff6b6b', image: 'assets/images/photo1.jpg' },
    { date: '18 Agustus 2024', title: 'Kencan di Bawah Pergola 🌿', description: 'Selfie santai berdua di bawah atap pergola kayu yang teduh penuh dedaunan hijau. Senyuman manismu dan kacamata bulatmu selalu membuatku jatuh hati.', icon: '🌿', color: '#34d399', image: 'assets/images/photo2.jpg' },
    { date: '30 November 2024', title: 'Keseruan di Snap Corner 📸', description: 'Memegang lembaran foto photobooth berlatar tirai emas mengkilap. Gaya pamer otot, kucing lucu, dan bersandar di bahu menunjukkan betapa serunya kita saat bersama.', icon: '📸', color: '#fbbf24', image: 'assets/images/photo3.jpg' },
    { date: '23 Februari 2025', title: 'Selfie Konyol & Menggemaskan 🐶', description: 'Kencan santai sambil bermain filter telinga anjing yang lucu. Aku menjulurkan lidah dengan pose damai, dan kamu berpose imut dengan jari di pipi.', icon: '🐶', color: '#a855f7', image: 'assets/images/photo4.jpg' },
    { date: '28 Maret 2025', title: 'Fisheye Photobooth Date 👁️', description: 'Mencoba photobooth dengan lensa fisheye sudut lebar yang unik. Kita memakai kardigan rajut hijau zaitun yang senada. Kamu berpose ceria di depan kamera!', icon: '👁️', color: '#3b82f6', image: 'assets/images/photo5.jpg' },
    { date: '28 Maret 2025', title: 'Kembaran Outfit Zaitun 💚', description: 'Pose kedua di dalam booth putih dengan outfit serasi kita. Senyuman manismu terpancar indah saat aku berdiri bersamamu penuh tawa.', icon: '💚', color: '#10b981', image: 'assets/images/photo6.jpg' },
    { date: '18 Mei 2025', title: 'Kencan Taman Pre-Anniversary 🌳', description: 'Jalan-jalan sore di taman hijau yang asri tepat sehari sebelum hari jadi kita yang pertama. Ekspresi wajahmu yang terkejut menggemaskan saat menoleh ke belakang.', icon: '🌳', color: '#06b6d4', image: 'assets/images/photo7.jpg' },
    { date: '1 Juni 2025', title: 'Self-Photo Studio Koboi 🤠', description: 'Sesi self-photo studio bertema koboi dengan latar belakang cokelat hangat. Kita memakai baju hitam, celana jins biru, dan membawa topi koboi yang ikonik!', icon: '🤠', color: '#f59e0b', image: 'assets/images/photo8.jpg' },
    { date: '1 Juni 2025', title: 'Pose Koboi Close-Up 😎', description: 'Lebih dekat dengan topi koboi kita. Posenya sangat berkarakter dan keren! Setiap momen di studio foto ini dipenuhi canda tawa kita berdua.', icon: '😎', color: '#d97706', image: 'assets/images/photo9.jpg' },
    { date: '1 Juni 2025', title: 'Koleksi Cermin Koboi 🪞', description: 'Mengabadikan momen di balik layar lewat mirror selfie setelah selesai sesi pemotretan bertema koboi. Kenangan kreatif yang seru banget!', icon: '🪞', color: '#ec4899', image: 'assets/images/photo10.jpg' },
    { date: '20 Juli 2025', title: 'Hari Ulang Ulang Tahun Jihan Ke-18 🎉', description: 'Merayakan hari spesialmu yang ke-18. Aku menyiapkan meja makan dengan kado yang dibungkus rapi serta segelas minuman manis dari Richeese Factory untuk merayakannya.', icon: '🎉', color: '#ec4899', image: 'assets/images/photo11.jpg' },
    { date: '20 Juli 2025', title: 'Kue Istimewa Ke-18 🎂', description: 'Kue ulang tahun putih cantik berhiaskan mentega pink, dekorasi kupu-kupu menawan, dan lilin emas angka 18 yang menyala hangat menunggumu meniupnya.', icon: '🎂', color: '#f43f5e', image: 'assets/images/photo12.jpg' },
    { date: '20 Juli 2025', title: 'Sentuhan Manis Kupu-kupu 🦋', description: 'Foto close-up dari kue ulang tahunmu yang dihiasi kupu-kupu pink cantik. Setiap detailnya dipilih khusus agar harimu terasa sangat berharga dan manis.', icon: '🦋', color: '#fb7185', image: 'assets/images/photo13.jpg' },
    { date: '20 Juli 2025', title: 'Make a Wish, Sayang 🕯️', description: 'Matamu berbinar bahagia menatap lilin menyala di atas kuemu. Senyuman manismu saat bersiap memanjatkan doa adalah momen terindah bagiku.', icon: '🕯️', color: '#fda4af', image: 'assets/images/photo14.jpg' },
    { date: '27 Agustus 2025', title: 'Retro Disco Ball Date 🪩', description: 'Kencan photobooth bergaya retro di bawah gemerlap bola disko gantung dengan latar tirai beludru merah menyala. Momen klasik yang takkan usang oleh waktu.', icon: '🪩', color: '#8b5cf6', image: 'assets/images/photo15.jpg' },
    { date: '27 Agustus 2025', title: 'Keseruan Retro Bersamamu 🤪', description: 'Pose lucu di bawah bola disko! Kamu bergaya imut di belakangku, membuat ekspresi wajah gembira yang selalu membuatku tertawa lepas bersamamu.', icon: '🤪', color: '#a78bfa', image: 'assets/images/photo16.jpg' },
    { date: '28 September 2025', title: 'Kencan Cafe yang Hangat 🥰', description: 'Kencan santai di sebuah kafe. Kamu mengenakan sweater rajut putih krem, menopang dagu dengan kedua tanganmu sambil menatapku penuh kehangatan dan senyuman manis.', icon: '🥰', color: '#fb7185', image: 'assets/images/photo17.jpg' },
    { date: '28 September 2025', title: 'Studio Musik Klasik 🎶', description: 'Sesi self-photo studio dengan latar dinding berhiaskan piringan hitam (vinyl) klasik dan lukisan Mona Lisa. Aku menopang dagu, dan kamu tersenyum manis di sampingku.', icon: '🎶', color: '#f59e0b', image: 'assets/images/photo18.jpg' },
    { date: '18 Oktober 2025', title: 'Tawa Ceria di Kafe Outdoor 😮', description: 'Selfie sore hari di area outdoor kafe. Kamu berpose kaget menggemaskan dengan membuka mulut lebar, sementara aku tersenyum tenang di sebelahmu.', icon: '😮', color: '#14b8a6', image: 'assets/images/photo19.jpg' },
    { date: '18 Oktober 2025', title: 'Pose Santai Sore Hari ✌️', description: 'Masih di kencan outdoor yang sama, aku membuat gaya telepon atau pose gaul yang kocak dengan jariku, dan kamu tersenyum manis penuh kedamaian.', icon: '✌️', color: '#0d9488', image: 'assets/images/photo20.jpg' },
    { date: '18 Oktober 2025', title: 'Studio Tirai Merah Elegan 😊', description: 'Foto photobooth dengan latar tirai beludru merah yang elegan dan hiasan bola disko perak di atas kita. Kamu tersenyum manis dengan balutan hijab cokelat mudamu.', icon: '😊', color: '#e11d48', image: 'assets/images/photo21.jpg' },
    { date: '18 Oktober 2025', title: 'Melihatmu Tertawa Lebar 😄', description: 'Kamu berbalik ke arahku sambil tertawa lebar menatapku penuh kebahagiaan. Tatapan dan tawa lepasmu adalah kebahagiaan terbesar bagiku.', icon: '😄', color: '#be185d', image: 'assets/images/photo22.jpg' },
    { date: '29 November 2025', title: 'Futuristic Pink Elevator 👾', description: 'Photobooth futuristik bertema lift pink menyala dengan lantai catur logam monokrom. Aku menunjuk pipi tembammu dengan gemas, membuatmu tersenyum manis.', icon: '👾', color: '#f43f5e', image: 'assets/images/photo23.jpg' },
    { date: '29 November 2025', title: 'Pose Cool di Lift Pink 😎', description: 'Gaya paling keren di dalam lift pink futuristik! Kamu melipat tangan bergaya penuh percaya diri, dan aku berpose santai bersamamu.', icon: '😎', color: '#db2777', image: 'assets/images/photo24.jpg' },
    { date: '29 November 2025', title: 'Sesi Foto Seragam SMA 🏫', description: 'Kencan seru mengenakan seragam SMA putih abu-abu kita! Kita berpose melompat dan bergaya ala pahlawan anime dengan satu kaki terangkat. Kocak dan sangat berkesan!', icon: '🏫', color: '#4b5563', image: 'assets/images/photo25.jpg' },
    { date: '15 Desember 2025', title: 'Dinding Kayu Abu-Abu Photobooth 🩶', description: 'Sesi photobooth hangat berlatar belakang kayu abu-abu estetis. Aku merangkulmu dengan penuh kasih sayang, dan kita tersenyum damai menghadap kamera.', icon: '🩶', color: '#475569', image: 'assets/images/photo26.png' },
    { date: '15 Desember 2025', title: 'Gaya Duckface yang Menggemaskan 😗', description: 'Pose kedua di photobooth kayu abu-abu. Kamu bersandar erat padaku dengan bibir manyun (duckface) yang lucu banget, sedangkan aku tersenyum bahagia berada di sisimu.', icon: '😗', color: '#334155', image: 'assets/images/photo27.png' },
    { date: '11 Maret 2026', title: 'Kopi Hangat & Cerita Sore ☕', description: 'Sore yang hangat di kedai kopi. Aku duduk menopang dagu, tersenyum lebar menatapmu yang sedang mengambil fotoku penuh dengan rasa sayang.', icon: '☕', color: '#b45309', image: 'assets/images/photo28.jpg' },
    { date: '11 Maret 2026', title: 'Kejutan Buket Krisan Indah 💐', description: 'Kamu memegang buket bunga krisan berwarna kuning, putih, dan pink yang cantik pemberianku. Senyum manismu dengan lesung pipi terpancar begitu indah.', icon: '💐', color: '#e11d48', image: 'assets/images/photo29.jpg' },
    { date: '7 Mei 2026', title: 'Perpisahan SMA Kita 🎓', description: 'Momen perpisahan kelulusan sekolah SMA kita. Baju seragam kita dipenuhi coretan tanda tangan, gambar lucu, dan foto polaroid kita berdua. Kamu memegang buket baby\'s breath cantik!', icon: '🎓', color: '#6366f1', image: 'assets/images/photo30.jpg' }
];

const dateIdeas = [
    { id: 1, icon: '🍿', title: 'Movie Night Under The Stars ✨', description: 'Nonton film romantis sambil popcorn dan selimut hangat', duration: '2-3 jam', location: 'Rumah/Rooftop' },
    { id: 2, icon: '🕯️', title: 'Candlelit Dinner Romantic 💕', description: 'Makan malam dengan cahaya lilin dan musik favorit', duration: '2 jam', location: 'Rumah/Restoran' },
    { id: 3, icon: '🌅', title: 'Sunset Promise 🌇', description: 'Jalan santai sambil liat matahari terbenam dan janji cinta', duration: '1.5 jam', location: 'Pantai/Bukit' },
    { id: 4, icon: '☕', title: 'Cozy Coffee Date 🫶', description: 'Ngopi sambil ngobrol seru dari hati ke hati', duration: '1-2 jam', location: 'Cafe favorit' },
    { id: 5, icon: '🧺', title: 'Romantic Picnic 💖', description: 'Piknik dengan bekal buatan tangan sendiri', duration: '2-3 jam', location: 'Taman Indah' },
    { id: 6, icon: '🎤', title: 'Duet Karaoke 🎶', description: 'Nyanyi lagu cinta berdua sampai tertawa bahagia', duration: '2 jam', location: 'Rumah/Studio' },
    { id: 7, icon: '📖', title: 'Reading Love Poems 📝', description: 'Baca puisi cinta dan saling menulis surat', duration: '2 jam', location: 'Cafe/Taman' },
    { id: 8, icon: '🎨', title: 'Paint Our Love Story 🎨', description: 'Lukis kenangan indah kita berdua', duration: '2-3 jam', location: 'Rumah' },
    { id: 9, icon: '💐', title: 'Flower Date 🌸', description: 'Belanja bunga dan bikin rangkaian bunga bersama', duration: '2 jam', location: 'Pasar Bunga' },
    { id: 10, icon: '🌙', title: 'Midnight Walk ✨', description: 'Jalan-jalan malam sambil liat bintang', duration: '1-2 jam', location: 'Taman/Kota' },
    { id: 11, icon: '🏞️', title: 'Sunrise Hiking 🌄', description: 'Pendakian ringan lihat matahari terbit', duration: '4 jam', location: 'Bukit/Gunung' },
    { id: 12, icon: '🍰', title: 'Dessert Tour 🍩', description: 'Mencoba dessert manis di berbagai tempat', duration: '2 jam', location: 'Kafe Dessert' },
    { id: 13, icon: '🎪', title: 'Fun Carnival 🎡', description: 'Bersenang-senang di karnaval, main game seru', duration: '3 jam', location: 'Festival Lokal' },
    { id: 14, icon: '🛶', title: 'Boat Adventure 🚣', description: 'Naik perahu sambil menikmati pemandangan', duration: '2 jam', location: 'Danau/Sungai' },
    { id: 15, icon: '🏰', title: 'Museum Date 🖼️', description: 'Jalan-jalan santai di museum sambil belajar bareng', duration: '2-3 jam', location: 'Museum' },
    { id: 16, icon: '🧁', title: 'Bake Together 🍪', description: 'Buat kue atau roti bareng di rumah', duration: '2-3 jam', location: 'Dapur' },
    { id: 17, icon: '🧘', title: 'Couple Yoga 🧘‍♀️', description: 'Yoga berdua untuk relaksasi', duration: '1 jam', location: 'Rumah' },
    { id: 18, icon: '🎥', title: 'DIY Photoshoot 📸', description: 'Foto-foto lucu dan romantis berdua', duration: '1-2 jam', location: 'Spot Favorit' },
    { id: 19, icon: '🌌', title: 'Stargazing Night 🌠', description: 'Lihat bintang sambil buat wishlist bersama', duration: '1-2 jam', location: 'Bukit/Atap' },
    { id: 20, icon: '🎮', title: 'Game Night 🎲', description: 'Main board game seru sambil snack', duration: '2 jam', location: 'Rumah' }
];


let currentTrack = 0;
let isPlaying = false;
const trackProgress = {};
let plannedDates = JSON.parse(localStorage.getItem('plannedDates') || '[]');
let likedPhotos = JSON.parse(localStorage.getItem('likedPhotos') || '[]');

// ========== SISTEM AUTH (HANYA ZEELOM) ==========
let hasFullAccess = false;
const allowedName = 'zeelom'; // hanya zeelom

function loadAuth() {
    const savedName = localStorage.getItem('userName');
    const savedAccess = localStorage.getItem('hasFullAccess');
    if (savedName && savedAccess !== null) {
        hasFullAccess = (savedAccess === 'true');
        return true;
    }
    return false;
}

function saveAuth(name, access) {
    localStorage.setItem('userName', name);
    localStorage.setItem('hasFullAccess', access);
    hasFullAccess = access;
}

function applyUIBasedOnAuth() {
    // Render ulang date plans (menampilkan tombol plan atau teks terbatas)
    renderDatePlans();

    // Tombol reset
    const resetBtn = document.getElementById('resetPlanBtn');
    if (resetBtn) {
        resetBtn.style.display = hasFullAccess ? 'inline-block' : 'none';
    }

    // Tombol love letter
    const loveBtn = document.getElementById('loveLetterBtn');
    if (loveBtn) {
        if (!hasFullAccess) {
            loveBtn.classList.add('disabled-love');
            loveBtn.disabled = true;
            loveBtn.style.pointerEvents = 'none';
        } else {
            loveBtn.classList.remove('disabled-love');
            loveBtn.disabled = false;
            loveBtn.style.pointerEvents = 'auto';
        }
    }
}

function showNameModal() {
    const modal = document.getElementById('nameAuthModal');
    if (!modal) return;
    modal.style.display = 'flex';

    const inputField = document.getElementById('visitorName');
    const submitBtn = document.getElementById('submitNameBtn');

    // Hapus event listener lama untuk menghindari duplikasi
    const newSubmitBtn = submitBtn.cloneNode(true);
    submitBtn.parentNode.replaceChild(newSubmitBtn, submitBtn);
    const newInput = inputField.cloneNode(true);
    newInput.value = ''; // Kosongkan input
    inputField.parentNode.replaceChild(newInput, inputField);

    const handleSubmit = () => {
        let rawName = newInput.value.trim().toLowerCase();
        if (rawName === '') {
            showToast('Masukkan nama dulu ya 💕');
            return;
        }

        const isAuthorized = (rawName === allowedName);
        saveAuth(rawName, isAuthorized);
        modal.style.display = 'none'; // Tutup modal

        applyUIBasedOnAuth(); // Terapkan UI sesuai akses

        if (isAuthorized) {
            showToast(`Halo ${rawName}! Selamat merencanakan kencan dan membaca surat 💖`);
            for (let i = 0; i < 5; i++) setTimeout(() => createHeart(), i * 200);
        } else {
            showToast(`Halo ${rawName}, kamu bisa lihat-lihat dulu ya 😊`);
        }
    };

    newSubmitBtn.onclick = handleSubmit;
    newInput.onkeypress = (e) => {
        if (e.key === 'Enter') handleSubmit();
    };
}

function initAuth() {
    const hasAuth = loadAuth();
    if (hasAuth) {
        // Sudah pernah login
        applyUIBasedOnAuth();
        
        // Pastikan modal tertutup (jika CSS tidak menyembunyikannya)
        const modal = document.getElementById('nameAuthModal');
        if (modal) modal.style.display = 'none';

        if (hasFullAccess) {
            showToast(`Selamat datang kembali, ${localStorage.getItem('userName')}! 💖`);
        } else {
            showToast(`Selamat datang kembali, ${localStorage.getItem('userName')}! 😊`);
        }
    } else {
        // Belum pernah login, tampilkan modal
        showNameModal();
    }
}

function logout() {
    // Hapus data login dari local storage
    localStorage.removeItem('userName');
    localStorage.removeItem('hasFullAccess');
    hasFullAccess = false;
    
    // Terapkan ulang UI (menyembunyikan tombol rahasia)
    applyUIBasedOnAuth();
    
    // Tutup profil modal jika sedang terbuka
    closeCoupleProfile();
    
    // Tampilkan kembali modal nama
    showNameModal();
}

// ========== FUNGSI LAINNYA (render, musik, dll) ==========
// (Sisanya sama seperti kode sebelumnya, tidak ada perubahan)

// Contoh fungsi renderDatePlans yang menggunakan hasFullAccess
function renderDatePlans() {
    const container = document.getElementById('dateContainer');
    if (!container) return;
    container.innerHTML = '';
    dateIdeas.forEach(date => {
        const isPlanned = plannedDates.includes(date.id);
        let actionHtml = '';
        if (hasFullAccess) {
            if (!isPlanned) {
                actionHtml = `<button class="plan-btn" onclick="planDate(${date.id})">Plan ✨</button>`;
            } else {
                actionHtml = '<span style="color: #4caf50;">✓ Planned</span>';
            }
        } else {
            actionHtml = '<span style="color: #aaa; font-size:12px;">🔒 Akses terbatas</span>';
        }
        const html = `
            <div class="date-card ${isPlanned ? 'planned' : ''}">
                <div class="date-icon">${date.icon}</div>
                <div class="date-info">
                    <div class="date-title">${date.title}</div>
                    <div class="date-desc">${date.description}</div>
                    <div class="date-desc">📍 ${date.location} • ⏱️ ${date.duration}</div>
                </div>
                <div>${actionHtml}</div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', html);
    });
}

// Fungsi planDate, resetPlans, openLoveLetter dengan pengecekan hasFullAccess
function planDate(id) {
    if (!hasFullAccess) {
        showToast('Maaf, hanya Zeelom yang bisa merencanakan kencan 💕');
        return;
    }
    if (plannedDates.includes(id)) {
        showToast('Yay! Kencan ini sudah direncanakan. Siap untuk momen bahagia! 🎉');
        return;
    }
    showConfirm('Yakin mau merencanakan kencan ini?', () => {
        plannedDates.push(id);
        localStorage.setItem('plannedDates', JSON.stringify(plannedDates));
        renderDatePlans();
        showToast('Yeay! Kencan berhasil direncanakan. Semoga hari ini tambah spesial! 💖');
        for (let i = 0; i < 10; i++) createHeart();
        openWhatsApp(id);
    }, () => {
        showToast('Tidak apa-apa, rencanakan nanti saja ya 💛');
    });
}

function resetPlans() {
    if (!hasFullAccess) {
        showToast('Akses ditolak. Hanya Zeelom yang bisa reset rencana.');
        return;
    }
    if (plannedDates.length === 0) {
        showToast('Tidak ada rencana yang perlu direset 💛');
        return;
    }
    showConfirm('Yakin mau reset semua rencana kencan?', () => {
        plannedDates = [];
        localStorage.setItem('plannedDates', JSON.stringify(plannedDates));
        renderDatePlans();
        showToast('Semua rencana berhasil direset! Mulai lagi dari awal ya 💕');
    }, () => {
        showToast('Reset dibatalkan. Rencana tetap aman 💖');
    });
}

function openLoveLetter() {
    if (!hasFullAccess) {
        showToast('Maaf, hanya Zeelom yang bisa membaca surat cinta ini 💕');
        return;
    }
    const modal = document.getElementById('loveLetterModal');
    modal.classList.add('active');
    for (let i = 0; i < 12; i++) setTimeout(() => createShootingStar(), i * 100);
    for (let i = 0; i < 10; i++) setTimeout(() => createHeart(), i * 120);
}

// FUNGSI TOAST NOTIFICATION
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerText = message;
    
    // Simple inline style untuk toast kalau tidak ada di css
    Object.assign(toast.style, {
        position: 'fixed',
        bottom: '80px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'rgba(0,0,0,0.8)',
        color: 'white',
        padding: '12px 24px',
        borderRadius: '50px',
        zIndex: '3000',
        fontSize: '14px',
        textAlign: 'center',
        opacity: '0',
        transition: 'opacity 0.3s'
    });
    
    document.body.appendChild(toast);
    setTimeout(() => toast.style.opacity = '1', 10);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// FUNGSI EFEK VISUAL
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.innerText = '💖';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}

function createShootingStar() {
    const star = document.createElement('div');
    star.innerHTML = '✨';
    Object.assign(star.style, {
        position: 'fixed',
        left: Math.random() * 100 + 'vw',
        top: '-20px',
        fontSize: '24px',
        zIndex: '999',
        pointerEvents: 'none',
        transition: 'all 1.5s linear'
    });
    document.body.appendChild(star);
    
    setTimeout(() => {
        star.style.transform = `translate(${Math.random() * 200 - 100}px, 100vh)`;
        star.style.opacity = '0';
    }, 50);
    
    setTimeout(() => star.remove(), 1500);
}

// FUNGSI RENDER KONTEN
function renderTimeline() {
    const container = document.getElementById('timelineContainer');
    if (!container) return;
    container.innerHTML = '';
    timelineEvents.forEach(event => {
        const html = `
            <div class="timeline-item">
                <div class="timeline-icon" style="background: ${event.color}20; color: ${event.color}">${event.icon}</div>
                <div class="timeline-content">
                    <div class="timeline-date">${event.date}</div>
                    <div class="timeline-title">${event.title}</div>
                    <div class="timeline-desc">${event.description}</div>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', html);
    });
}

function renderGallery() {
    const container = document.getElementById('galleryContainer');
    if (!container) return;
    container.innerHTML = '';
    photos.forEach(photo => {
        const isLiked = likedPhotos.includes(photo.id);
        const html = `
            <div class="gallery-item" onclick="openImage('${photo.url}', '${photo.caption}')">
                <img src="${photo.url}" alt="${photo.caption}">
                <div class="gallery-overlay">${photo.caption}</div>
                <button class="like-btn" onclick="toggleLike(event, ${photo.id})" style="color: ${isLiked ? '#ec4899' : '#ccc'}">
                    <i class="${isLiked ? 'fas' : 'far'} fa-heart"></i>
                </button>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', html);
    });
}

function renderPlaylist() {
    const container = document.getElementById('playlistContainer');
    if (!container) return;
    container.innerHTML = '';
    playlist.forEach((track, index) => {
        const html = `
            <div class="playlist-item ${index === currentTrack ? 'active' : ''}" onclick="playTrack(${index})">
                <div style="font-weight: bold;">${track.title}</div>
                <div style="font-size: 12px; color: #888;">${track.artist}</div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', html);
    });
}

// FUNGSI MUSIK
function loadTrack() {
    const audio = document.getElementById('audioPlayer');
    const track = playlist[currentTrack];
    if(!audio || !track) return;
    audio.src = track.url;
    document.getElementById('trackTitle').innerText = track.title;
    document.getElementById('trackArtist').innerText = track.artist;
    document.getElementById('albumArt').style.backgroundImage = `url('${track.image}')`;
    document.getElementById('albumArt').style.backgroundSize = 'cover';
    document.getElementById('albumArt').innerHTML = '';
    renderPlaylist();
}

function togglePlay() {
    const audio = document.getElementById('audioPlayer');
    const playBtn = document.getElementById('playBtn');
    const albumArt = document.getElementById('albumArt');
    
    if (isPlaying) {
        audio.pause();
        playBtn.innerHTML = '<i class="fas fa-play"></i>';
        albumArt.classList.remove('playing');
    } else {
        audio.play().catch(e => console.log("Audio play failed:", e));
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        albumArt.classList.add('playing');
    }
    isPlaying = !isPlaying;
}

function playTrack(index) {
    currentTrack = index;
    loadTrack();
    isPlaying = false;
    togglePlay();
}

function nextTrack() {
    currentTrack = (currentTrack + 1) % playlist.length;
    loadTrack();
    isPlaying = false;
    togglePlay();
}

function prevTrack() {
    currentTrack = (currentTrack - 1 + playlist.length) % playlist.length;
    loadTrack();
    isPlaying = false;
    togglePlay();
}

// EVENT LISTENER AUDIO
const audioPlayer = document.getElementById('audioPlayer');
if(audioPlayer) {
    audioPlayer.addEventListener('ended', nextTrack);
}

// FUNGSI LOVE COUNTER
function updateLoveCounter() {
    const now = new Date();
    const diff = now - START_DATE;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    
    const elDays = document.getElementById('loveDays');
    if(elDays) elDays.innerText = days + ' Hari';
    
    const elHours = document.getElementById('loveHours');
    if(elHours) elHours.innerText = hours;
    
    const elMinutes = document.getElementById('loveMinutes');
    if(elMinutes) elMinutes.innerText = minutes;
    
    const elSeconds = document.getElementById('loveSeconds');
    if(elSeconds) elSeconds.innerText = seconds;
}
setInterval(updateLoveCounter, 1000);

// FUNGSI NAVIGASI
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');
    
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');
            
            const target = item.getAttribute('data-page');
            pages.forEach(p => {
                p.classList.remove('active-page');
                if (p.id === target + 'Page') {
                    p.classList.add('active-page');
                }
            });
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
}

// FUNGSI MODAL DAN INTERAKSI
function openImage(url, caption) {
    const modal = document.getElementById('imageModal');
    document.getElementById('modalImage').src = url;
    document.getElementById('modalCaption').innerText = caption;
    modal.classList.add('active');
}

function closeModal() {
    document.getElementById('imageModal').classList.remove('active');
}

function toggleLike(event, id) {
    event.stopPropagation();
    const isLiked = likedPhotos.includes(id);
    if (isLiked) {
        likedPhotos = likedPhotos.filter(pId => pId !== id);
    } else {
        likedPhotos.push(id);
        for(let i=0; i<3; i++) setTimeout(createHeart, i*100);
    }
    localStorage.setItem('likedPhotos', JSON.stringify(likedPhotos));
    renderGallery();
}

function closeLoveLetter() {
    document.getElementById('loveLetterModal').classList.remove('active');
}

function openCoupleProfile() {
    document.getElementById('coupleProfileModal').classList.add('active');
}

function closeCoupleProfile() {
    document.getElementById('coupleProfileModal').classList.remove('active');
}

let confirmCallback = null;
let cancelCallback = null;

function showConfirm(message, onConfirm, onCancel) {
    const modal = document.getElementById('confirmModal');
    document.getElementById('confirmMessage').innerText = message;
    confirmCallback = onConfirm;
    cancelCallback = onCancel;
    modal.classList.add('active');
}

function handleConfirm(isConfirmed) {
    document.getElementById('confirmModal').classList.remove('active');
    if (isConfirmed && confirmCallback) confirmCallback();
    if (!isConfirmed && cancelCallback) cancelCallback();
}

function openWhatsApp(id) {
    const date = dateIdeas.find(d => d.id === id);
    if(date) {
        const text = encodeURIComponent(`Sayanggg, aku mau ajak kamu kencan: ${date.title}! 💕\n\nLokasi: ${date.location}\nDurasi: ${date.duration}\n\nCan't wait! 😍`);
        window.open(`https://wa.me/?text=${text}`, '_blank');
    }
}

// Inisialisasi saat halaman dimuat
window.addEventListener('DOMContentLoaded', () => {
    // Panggil semua fungsi render awal
    renderTimeline();
    renderGallery();
    renderPlaylist();
    renderDatePlans();
    loadTrack();
    updateLoveCounter();
    initNavigation();

    // Setup event close modal
    document.getElementById('imageModal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('imageModal')) closeModal();
    });
    document.getElementById('loveLetterModal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('loveLetterModal')) closeLoveLetter();
    });
    document.getElementById('coupleProfileModal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('coupleProfileModal')) closeCoupleProfile();
    });

    // Jalankan autentikasi (akan tampilkan modal jika perlu)
    initAuth();
});