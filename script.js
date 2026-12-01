document.addEventListener('DOMContentLoaded', () => {
    const bgMusic = document.getElementById('bg-music');
    const musicHint = document.getElementById('music-hint');
    const startBtn = document.getElementById('start-btn');
    const returnInitialBtn = document.getElementById('return-initial-btn');
    const navbar = document.getElementById('navbar');

    const screen1 = document.getElementById('screen-1');
    const screen2 = document.getElementById('screen-2');
    const cloudContainer = document.getElementById('cloud-container');

    const cakeTapArea = document.getElementById('cake-tap-area');
    const cakeSvg = document.getElementById('cake-svg');
    const instructionText = document.getElementById('instruction-text');
    const birthdayMessage = document.getElementById('birthday-message');
    const adventureSection = document.getElementById('adventure');
    const gallerySection = document.getElementById('gallery');

    let musicStarted = false;
    let isTransitioning = false;
    let onScreen2 = false;
    let tapCount = 0;
    const maxTaps = 5;

    // 1. Putar musik saat mengetuk di mana saja pertama kali
    function playAudioOnFirstTap() {
        if (!musicStarted) {
            bgMusic.play().then(() => {
                musicStarted = true;
                if (musicHint) musicHint.style.display = 'none';
            }).catch(() => {});
        }
    }

    document.body.addEventListener('click', playAudioOnFirstTap);
    document.body.addEventListener('touchstart', playAudioOnFirstTap, { passive: true });

    // Sticky navbar style saat scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        revealVisibleElements();
    }, { passive: true });

    // 2. Masuk ke Layar 2 via Transisi Awan (awan.png dari kanan & kiri)
    startBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        playAudioOnFirstTap();
        if (isTransitioning) return;
        isTransitioning = true;

        cloudContainer.classList.add('cover');

        setTimeout(() => {
            screen1.style.display = 'none';
            document.body.classList.add('pink-mode');
            screen2.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'instant' });

            setTimeout(() => {
                cloudContainer.classList.remove('cover');
                onScreen2 = true;
                isTransitioning = false;
            }, 300);
        }, 1250);
    });

    // 3. Ketuk di Layar 2 -> Kue bergoyang 1x per ketuk -> 5x ketuk meledak
    cakeTapArea.addEventListener('click', () => {
        if (!onScreen2 || tapCount >= maxTaps) return;

        tapCount++;

        cakeSvg.classList.remove('wobble-anim');
        void cakeSvg.getBoundingClientRect();

        if (tapCount < maxTaps) {
            cakeSvg.classList.add('wobble-anim');
            const sisa = maxTaps - tapCount;
            instructionText.textContent = `diketuk yaa maniss (${sisa}x lagi!)`;
        } else {
            instructionText.style.display = 'none';
            cakeSvg.classList.add('explode-anim');
            createExplosionParticles();

            setTimeout(() => {
                cakeSvg.style.display = 'none';
                birthdayMessage.classList.remove('hidden');
                adventureSection.classList.remove('hidden-section');
                gallerySection.classList.remove('hidden-section');
                revealVisibleElements();
            }, 420);
        }
    });

    // 4. Tombol di Paling Bawah -> Kembali Masuk ke Halaman Awal
    returnInitialBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (isTransitioning) return;
        isTransitioning = true;
        onScreen2 = false;

        cloudContainer.classList.add('cover');

        setTimeout(() => {
            window.scrollTo({ top: 0, behavior: 'instant' });
            screen2.classList.remove('active');
            document.body.classList.remove('pink-mode');
            screen1.style.display = 'flex';

            tapCount = 0;
            cakeSvg.style.display = 'block';
            cakeSvg.classList.remove('explode-anim', 'wobble-anim');
            instructionText.style.display = 'inline-block';
            instructionText.textContent = 'diketuk yaa maniss';
            birthdayMessage.classList.add('hidden');
            adventureSection.classList.add('hidden-section');
            gallerySection.classList.add('hidden-section');
            document.querySelectorAll('.reveal').forEach(el => el.classList.remove('visible'));

            setTimeout(() => {
                cloudContainer.classList.remove('cover');
                isTransitioning = false;
            }, 300);
        }, 1250);
    });

    // 5. Galeri Slider Foto (foto1.jpg, foto2.jpg, foto3.jpg)
    const gallerySlides = [
        {
            photo: "foto4.jpeg",
            title: "Harapan Mamas",
            plainTitle: "Harapan Mamas",
            year: "01 / 03",
            caption: "Semoga dedee bisa selalu bersama mamas, di hari ketika terbaik maupun terpuruknya mamas"
        },
        {
            photo: "foto5.jpeg",
            title: "Doa Mamas",
            plainTitle: "Doa Mamas",
            year: "02 / 03",
            caption: "Mamas harap dede menjadi anak yang sholehah, baik, rajin, dan pintar"
        },
        {
            photo: "foto6.jpeg",
            title: "Suara Hati Mamas",
            plainTitle: "Suara Hati Mamas",
            year: "03 / 03",
            caption: "mamas sayanggg banget sama dede, mamas cinta banget sama dede. maaf yaa kalo mamas cemburuan, suka ngatur dede, dan gampang sedih kalo di tinggal sebentar"
        }
    ];

    let slideIndex = 0;
    const galImg = document.getElementById('gallery-img');
    const galTitle = document.getElementById('gallery-title');
    const galYear = document.getElementById('gallery-year');
    const galCaption = document.getElementById('gallery-caption');

    function renderSlide(idx) {
        const s = gallerySlides[idx];
        galImg.style.opacity = '0.35';
        setTimeout(() => {
            galImg.src = s.photo;
            galTitle.innerHTML = s.title;
            galYear.textContent = s.year;
            galCaption.textContent = s.caption;
            galImg.style.opacity = '1';
        }, 140);
    }

    document.getElementById('next-slide').addEventListener('click', (e) => {
        e.stopPropagation();
        slideIndex = (slideIndex + 1) % gallerySlides.length;
        renderSlide(slideIndex);
    });

    document.getElementById('prev-slide').addEventListener('click', (e) => {
        e.stopPropagation();
        slideIndex = (slideIndex - 1 + gallerySlides.length) % gallerySlides.length;
        renderSlide(slideIndex);
    });

    // 6. Modal Lightbox Foto
    const modal = document.getElementById('modal');
    const modalClose = document.getElementById('modal-close');
    const modalPhoto = document.getElementById('modal-photo');
    const modalTag = document.getElementById('modal-tag');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');

    function showModal({ photo, tag, title, desc }) {
        modalPhoto.src = photo;
        modalTag.textContent = tag;
        modalTitle.textContent = title;
        modalDesc.textContent = desc;
        modal.classList.add('open');
    }

    document.querySelectorAll('.activity-card .btn-card').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            showModal({
                photo: btn.getAttribute('data-photo'),
                tag: btn.getAttribute('data-modal-tag'),
                title: btn.getAttribute('data-modal-title'),
                desc: "semoga selalu sehat, bahagia, dan dikelilingi hal-hal baik."
            });
        });
    });

    document.getElementById('gallery-expand-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        const curr = gallerySlides[slideIndex];
        showModal({
            photo: curr.photo,
            tag: `GALLERY — ${curr.year}`,
            title: curr.plainTitle,
            desc: curr.caption
        });
    });

    document.getElementById('login-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        showModal({
            photo: "foto01.jpeg",
            tag: "ultah ke 17",
            title: "bayii kawak 17 bulan",
            desc: "Halaman spesial ini dibuat khusus untuk merayakan ulang tahun ke-17. yaitu bayi kawak mamas"
        });
    });

    modalClose.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('open');
    });

    function createExplosionParticles() {
        const colors = ['#ff5c8a', '#ffbe0b', '#e06a3b', '#8338ec', '#ff85a2'];
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        for (let i = 0; i < 48; i++) {
            const particle = document.createElement('div');
            particle.classList.add('confetti');
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            particle.style.left = centerX + 'px';
            particle.style.top = centerY + 'px';
            document.body.appendChild(particle);

            const angle = Math.random() * Math.PI * 2;
            const velocity = 80 + Math.random() * 190;
            const destX = Math.cos(angle) * velocity;
            const destY = Math.sin(angle) * velocity;

            particle.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${destX}px, ${destY}px) scale(0.3)`, opacity: 0 }
            ], {
                duration: 850 + Math.random() * 400,
                easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
                fill: 'forwards'
            });

            setTimeout(() => particle.remove(), 1300);
        }
    }

    function revealVisibleElements() {
        const triggerBottom = window.innerHeight * 0.95;
        document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top <= triggerBottom) {
                const delay = Number(el.getAttribute('data-delay') || 0);
                setTimeout(() => el.classList.add('visible'), delay);
            }
        });
    }
});