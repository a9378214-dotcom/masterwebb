/* =====================================
   MASTER PULSA
   JAVASCRIPT
===================================== */


/* =====================================
   1. NAVIGASI MOBILE
===================================== */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function() {

        navMenu.classList.toggle("show");

    });

}


/* =====================================
   2. FORMULIR KOMPLAIN
===================================== */

const complaintForm = document.getElementById("complaintForm");

if (complaintForm) {

    complaintForm.addEventListener("submit", function(event) {

        // Mencegah halaman melakukan reload
        event.preventDefault();


        // Mengambil data formulir
        const nama = document.getElementById("nama").value.trim();

        const telepon = document.getElementById("telepon").value.trim();

        const produk = document.getElementById("produk").value.trim();

        const keluhan = document.getElementById("keluhan").value.trim();


        // Memastikan data tidak kosong
        if (!nama || !telepon || !produk || !keluhan) {

            alert("Mohon lengkapi seluruh formulir!");

            return;

        }


        // Nomor WhatsApp Master Pulsa
        const nomorWhatsApp = "6288902915015";


        // Membuat isi pesan
        const pesan =
            "HALO MASTER PULSA\n\n" +

            "Saya ingin menyampaikan keluhan produk.\n\n" +

            "Nama Pelanggan: " + nama + "\n" +

            "Nomor Telepon: " + telepon + "\n" +

            "Nama Produk: " + produk + "\n" +

            "Deskripsi Keluhan: " + keluhan + "\n\n" +

            "Mohon informasi mengenai penanganan keluhan saya.\n\n" +

            "Terima kasih.";


        // Membuat URL WhatsApp
        const urlWhatsApp =
            "https://wa.me/" +
            nomorWhatsApp +
            "?text=" +
            encodeURIComponent(pesan);


        // Membuka WhatsApp
        window.open(urlWhatsApp, "_blank");

    });

}