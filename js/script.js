document.addEventListener('DOMContentLoaded', function () {

    const navbar = document.querySelector('nav');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    // ===== Navbar color on scroll =====
    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            navbar.classList.add('nav-color');
            navbar.classList.remove('bg-transparent');
        } else {
            navbar.classList.add('bg-transparent');
            navbar.classList.remove('nav-color');
        }

        setActiveMenuOnScroll();
    });

    // ===== Active menu on click =====
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            navLinks.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // ===== Active menu on scroll =====
    function setActiveMenuOnScroll() {
        let scrollPos = window.scrollY + 150;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // ===== Search & Filter Galeri =====

    // ===== Search & Filter Galeri =====
    const btnCari = document.getElementById('btnCari');
    const btnJenis = document.getElementById('btnJenis');
    const btnHarga = document.getElementById('btnHarga');
    const keywordInput = document.getElementById('keywordSearch');
    const products = document.querySelectorAll('.product-card');

    let selectedJenis = '';
    let selectedHarga = '';

    // ===== PILIH JENIS =====
    document.querySelectorAll('#jenisProduk .dropdown-item').forEach(item => {
        item.addEventListener('click', function (e) {
            e.preventDefault();
            selectedJenis = this.dataset.value || '';
            btnJenis.innerText = this.innerText;
        });
    });

    // ===== PILIH HARGA =====
    document.querySelectorAll('#rangeHarga .dropdown-item').forEach(item => {
        item.addEventListener('click', function (e) {
            e.preventDefault();
            selectedHarga = this.dataset.value || '';
            btnHarga.innerText = this.innerText;
        });
    });

    // ===== FILTER + SEARCH =====
    btnCari.addEventListener('click', function () {

        const keyword = keywordInput.value.toLowerCase().trim();
        let found = false;

        products.forEach(product => {
            const jenis = product.dataset.jenis.toLowerCase();
            const harga = parseInt(product.dataset.harga);
            const nama = product.querySelector('h4').innerText.toLowerCase();
            const warna = (product.dataset.warna || '').toLowerCase();

            let cocok = true;

            // Filter jenis
            if (selectedJenis && jenis !== selectedJenis) {
                cocok = false;
            }

            // Filter harga
            if (selectedHarga) {
                const [min, max] = selectedHarga.split('-').map(Number);
                if (harga < min || harga > max) {
                    cocok = false;
                }
            }

            // Filter keyword (nama / jenis / warna)
            if (keyword) {
                if (
                    !nama.includes(keyword) &&
                    !jenis.includes(keyword) &&
                    !warna.includes(keyword)
                ) {
                    cocok = false;
                }
            }

            // Tampilkan / sembunyikan
            if (cocok) {
                product.classList.remove('d-none');
                found = true;
            } else {
                product.classList.add('d-none');
            }
        });

        if (found) {
            document.getElementById('galeri')
                .scrollIntoView({ behavior: 'smooth' });
        } else {
            alert('Produk tidak ditemukan');
        }
    });

    // ===== Form Kontak =====
    const formKontak = document.querySelector('.card-contact form');

    formKontak.addEventListener('submit', function (e) {
        e.preventDefault();

        const email = formKontak.querySelector('input[type="email"]').value.trim();
        const pertanyaan = formKontak.querySelector('input[type="text"]').value.trim();

        if (email === '' || pertanyaan === '') {
            alert('Silakan lengkapi email dan pertanyaan');
            return;
        }

        // Reset form
        formKontak.reset();

        // Tampilkan modal
        const successModal = new bootstrap.Modal(
            document.getElementById('successModal')
        );
        successModal.show();
    });


});
