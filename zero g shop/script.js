document.addEventListener("DOMContentLoaded", () => {
    // 3D Tilt Effect on Hero Cube
    const heroImageContainer = document.querySelector('.hero-image-container');
    const heroCube = document.querySelector('.hero-cube');

    if(heroImageContainer && heroCube) {
        heroImageContainer.addEventListener('mousemove', (e) => {
            const rect = heroImageContainer.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -20;
            const rotateY = ((x - centerX) / centerX) * 20;
            
            // Apply a base 45deg rotation for the cube, plus dynamic rotation
            heroCube.style.transform = `rotateX(${45 + rotateX}deg) rotateY(${45 + rotateY}deg)`;
        });

        heroImageContainer.addEventListener('mouseleave', () => {
            heroCube.style.transform = `rotateX(45deg) rotateY(45deg)`;
        });
    }

    // Interactive Neon Buttons Click Effect
    const buttons = document.querySelectorAll('.neon-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            let ripple = document.createElement('span');
            ripple.classList.add('ripple');
            this.appendChild(ripple);

            let x = e.clientX - e.target.offsetLeft;
            let y = e.clientY - e.target.offsetTop;

            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Smooth Scroll for Nav Links
    document.querySelectorAll('.nav-links a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
