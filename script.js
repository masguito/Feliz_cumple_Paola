document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('start-btn');
    const introScreen = document.getElementById('intro-screen');
    const cardContainer = document.getElementById('card-container');
    const bgMusic = document.getElementById('bg-music');
    const cover = document.getElementById('cover');
    const particlesContainer = document.getElementById('particles-container');
    const fireworksContainer = document.getElementById('fireworks-container');

    let isOpen = false;

    // Intro Screen Logic
    startBtn.addEventListener('click', () => {
        // Start playing music
        bgMusic.volume = 0.5;
        bgMusic.play().catch(e => console.log("Audio play blocked", e));

        // Create initial firework burst
        createFireworksBurst(window.innerWidth / 2, window.innerHeight / 2);

        // Hide intro screen
        introScreen.classList.add('hidden');

        // Show card container with slight delay for dramatic effect
        setTimeout(() => {
            cardContainer.style.opacity = '1';
            cardContainer.style.pointerEvents = 'auto';
        }, 800);
    });

    // Handle Card Open
    cover.addEventListener('click', () => {
        if (!isOpen) {
            // Open the card
            cardContainer.classList.add('is-open');
            isOpen = true;

            // Secondary firework burst when opening the card
            setTimeout(() => {
                createFireworksBurst(window.innerWidth / 2, window.innerHeight / 2, 40);
            }, 300);

            // Start particle animation (Rose petals and sparkles)
            createParticles();
        }
    });

    // Function to create fireworks burst
    function createFireworksBurst(x, y, amount = 30) {
        const colors = ['#D4AF37', '#F3E5AB', '#B30000', '#FFD700', '#FFA500'];
        
        for (let i = 0; i < amount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('firework-particle');
            
            // Random size and color
            const size = Math.random() * 8 + 4;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            
            // Starting position
            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;
            
            // Calculate random trajectory
            const angle = Math.random() * Math.PI * 2;
            const velocity = 50 + Math.random() * 150; // Random distance
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity;
            
            particle.style.setProperty('--tx', `${tx}px`);
            particle.style.setProperty('--ty', `${ty}px`);
            
            fireworksContainer.appendChild(particle);
            
            // Clean up
            setTimeout(() => {
                particle.remove();
            }, 1000);
        }
    }

    // Function to create floating particles
    function createParticles() {
        const particleTypes = ['🌹', '✨', '💛', '🌟'];
        const numParticles = 30;

        for (let i = 0; i < numParticles; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.classList.add('particle');
                
                particle.innerText = particleTypes[Math.floor(Math.random() * particleTypes.length)];
                
                particle.style.left = Math.random() * 100 + 'vw';
                particle.style.fontSize = (Math.random() * 20 + 10) + 'px';
                
                particle.style.animationDuration = (Math.random() * 3 + 4) + 's';
                
                particlesContainer.appendChild(particle);

                setTimeout(() => {
                    particle.remove();
                }, 7000);
            }, i * 200);
        }

        setInterval(() => {
            if(isOpen && document.visibilityState === 'visible') {
                const particle = document.createElement('div');
                particle.classList.add('particle');
                particle.innerText = particleTypes[Math.floor(Math.random() * particleTypes.length)];
                particle.style.left = Math.random() * 100 + 'vw';
                particle.style.fontSize = (Math.random() * 20 + 10) + 'px';
                particle.style.animationDuration = (Math.random() * 3 + 4) + 's';
                particlesContainer.appendChild(particle);
                setTimeout(() => { particle.remove(); }, 7000);
            }
        }, 800);
    }
});
