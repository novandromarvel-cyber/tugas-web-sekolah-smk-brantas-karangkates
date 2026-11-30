
// Mengambil elemen popup
const popup = document.getElementById("popupJurusan");
const popupJudul = document.getElementById("popupJudul");
const popupDeskripsi = document.getElementById("popupDeskripsi");
const tombolTutup = document.getElementById("tutupPopup");

// Mengambil semua tombol Selengkapnya
const tombolJurusan = document.querySelectorAll(".jurusan-info a");
const deskripsiJurusan = {
    "RPL": "Jurusan ini mempelajari cara membuat software, mulai dari website, aplikasi Android, aplikasi desktop, sampai game. Lulusannya bisa bekerja sebagai programmer, web developer, mobile developer, atau software tester, bisa juga melanjutkan kuliah di bidang Informatika/Teknik Informatika..",
    "DKV": "Jurusan ini mempelajari cara menyampaikan pesan, ide, atau informasi lewat elemen visual seperti gambar, tipografi, warna, tata letak, foto, video, dan animasi, supaya pesannya mudah dipahami dan menarik bagi audiens. Hasil karya DKV ada di sekitar kita, misalnya logo, poster, kemasan produk, iklan, desain aplikasi, konten media sosial, buku, dan film animasi.",
    "OTO": "Jurusan yang mempelajari cara kerja, perawatan, perbaikan, dan diagnosis kendaraan bermotor, mulai dari mobil dan motor sampai kendaraan berat. Lulusannya bisa bekerja sebagai mekanik, teknisi bengkel resmi, atau membuka bengkel sendiri.",
    "TKL": "Jurusan yang mempelajari cara kerja, pemasangan, perawatan, dan perbaikan sistem kelistrikan. Mulai dari instalasi listrik rumah dan gedung, motor listrik, panel kontrol, sampai pembangkitan dan distribusi daya.",
    "TEKNIK MESIN": "Jurusan yang mempelajari cara merancang, membuat, mengoperasikan, dan merawat mesin serta sistem mekanik. Di tingkat SMK, jurusan ini biasanya disebut Teknik Permesinan atau Teknik Mesin, dan banyak praktik bengkelnya.",
    "BUSANA": "Jurusan yang mempelajari cara merancang, membuat, dan memproduksi pakaian, Jurusan ini cocok untuk orang yang suka menggambar, kreatif, teliti, dan tertarik dengan dunia fashion.",
    "TATA BOGA": "Jurusan yang mempelajari seluk-beluk pengolahan makanan dan minuman, mulai dari memilih bahan, memasak, menyajikan, sampai mengelola usaha kuliner. Di SMK jurusan ini biasanya disebut Tata Boga atau Kuliner, sedangkan di perguruan tinggi sering muncul sebagai Pendidikan Tata Boga (PKK/Teknologi Pendidikan) atau Seni Kuliner.",
};
// Ketika tombol jurusan diklik
tombolJurusan.forEach(function(tombol) {

    tombol.addEventListener("click", function(event) {

        // Mencegah halaman kembali ke atas
        event.preventDefault();

        // Mengambil kartu tempat tombol berada
        const kartu = tombol.closest(".jurusan-card");

        // Mengambil informasi jurusan
        const nama = kartu.querySelector("h2").textContent;
        const deskripsi = kartu.querySelector("p").textContent;

        // Memasukkan informasi ke popup
        popupJudul.textContent = nama;
popupDeskripsi.textContent = deskripsiJurusan[nama] || deskripsi;

        // Menampilkan popup
        popup.style.display = "flex";

    });

});

// Menutup popup dengan tombol X
tombolTutup.addEventListener("click", function() {
    popup.style.display = "none";
});

// Menutup popup dengan klik di luar kotak
popup.addEventListener("click", function(event) {

    if (event.target === popup) {
        popup.style.display = "none";
    }

});

// Menutup popup dengan tombol Escape
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        popup.style.display = "none";
    }

});
