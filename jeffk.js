document.addEventListener("DOMContentLoaded", () => {

    const track = document.querySelector('.watch-track');
    const cards = document.querySelectorAll('.watch-card');
    const nextBtn = document.querySelector('.next');
    const prevBtn = document.querySelector('.prev');

    let currentIndex = 0;
    const totalCards = cards.length;
    let visibleCards = 3;

    function updateVisibleCards() {
        if (window.innerWidth < 768) visibleCards = 1;
        else if (window.innerWidth < 992) visibleCards = 2;
        else visibleCards = 3;
    }

    function updateCarousel() {
        const cardStyle = window.getComputedStyle(cards[0]);
        const cardWidth = cards[0].offsetWidth
            + parseInt(cardStyle.marginLeft)
            + parseInt(cardStyle.marginRight);
        const offset = -currentIndex * cardWidth;
        track.style.transform = `translateX(${offset}px)`;
    }

    nextBtn.addEventListener('click', () => {
        currentIndex++;
        if (currentIndex > totalCards - visibleCards) {
            currentIndex = 0;
        }
        updateCarousel();
    });

    prevBtn.addEventListener('click', () => {
        currentIndex--;
        if (currentIndex < 0) {
            currentIndex = totalCards - visibleCards;
        }
        updateCarousel();
    });

    window.addEventListener('resize', () => {
        updateVisibleCards();
        if (currentIndex > totalCards - visibleCards) {
            currentIndex = totalCards - visibleCards;
        }
        updateCarousel();
    });

    updateVisibleCards();
    updateCarousel();

    const aboutModal = document.createElement('div');
    aboutModal.id = 'aboutModal';
    aboutModal.classList.add('modal');
    aboutModal.innerHTML = `
        <div class="modal-content animate-popup">
            <span class="close">&times;</span>
            <h2>About WAXEN</h2>
            <p>
                Welcome to <strong>WAXEN Watches</strong> — where precision meets timeless design.
                Every piece in our collection is crafted to embody sophistication, durability, and passion for horology.
            </p>
            <p>
                WAXEN was founded by <strong>Josh Relloso</strong>, a proud graduate of 
                <strong>Bestlink College of the Philippines</strong>.  
                This project was first released on <strong>October 2025</strong>.
            </p>
            <p>
                Our journey began with a simple vision: to create watches that don’t just tell time — 
                but tell a story of craftsmanship and elegance.  
                Each model reflects dedication to art and engineering, designed for those who value precision in every second.
            </p>
        </div>
    `;
    document.body.appendChild(aboutModal);

    const aboutLink = document.querySelector('a[href="#about"]');
    const closeBtn = aboutModal.querySelector('.close');

    aboutLink.addEventListener('click', (e) => {
        e.preventDefault();
        aboutModal.style.display = 'flex';
        setTimeout(() => {
            aboutModal.querySelector('.modal-content').classList.add('show');
        }, 10);
    });

    closeBtn.addEventListener('click', () => {
        aboutModal.querySelector('.modal-content').classList.remove('show');
        setTimeout(() => {
            aboutModal.style.display = 'none';
        }, 300);
    });

    window.addEventListener('click', (e) => {
        if (e.target === aboutModal) {
            aboutModal.querySelector('.modal-content').classList.remove('show');
            setTimeout(() => {
                aboutModal.style.display = 'none';
            }, 300);
        }
    });

    const contactLink = document.querySelector('a[href="#contact"]');
    if (contactLink) {
        contactLink.addEventListener('click', (e) => {
            e.preventDefault();
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    const sendBtn = document.querySelector('#sendMessage');
    if (sendBtn) {
        sendBtn.addEventListener('click', () => {
            const name = document.querySelector('#name').value.trim();
            const email = document.querySelector('#email').value.trim();
            const message = document.querySelector('#message').value.trim();

            if (!name || !email || !message) {
                alert("Please fill out all fields before sending.");
                return;
            }

            alert(`Message sent successfully!\n\nFrom: ${name}\nEmail: ${email}\nMessage: ${message}`);
            document.querySelector('#name').value = '';
            document.querySelector('#email').value = '';
            document.querySelector('#message').value = '';
        });
    }
});
