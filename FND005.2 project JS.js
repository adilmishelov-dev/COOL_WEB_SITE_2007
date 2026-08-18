const card = document.getElementById('tiltCard');
const layers = card.querySelectorAll('.card-img');

card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;  // 0 to 1
    const y = (e.clientY - rect.top) / rect.height;  // 0 to 1

    const rotateY = (x - 0.5) * 20;
    const rotateX = (0.5 - y) * 20;

    card.style.transform = `perspective(500px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.08)`;
});

const images = (card.dataset.images || '').split(',').map(s => s.trim()).filter(Boolean);
let slideIndex = 0;
let activeLayer = 0;
let slideInterval = null;

card.addEventListener('mouseenter', () => {
    if (images.length < 2) return;

    slideIndex = 0;
    slideInterval = setInterval(() => {
        slideIndex = (slideIndex + 1) % images.length;
        const nextLayer = 1 - activeLayer; 

        layers[nextLayer].src = images[slideIndex];
        layers[nextLayer].classList.add('active');
        layers[activeLayer].classList.remove('active');

        activeLayer = nextLayer;
    }, 2100); // timer
});

card.addEventListener('mouseleave', () => {
    clearInterval(slideInterval);
    slideInterval = null;

    // image to back
    layers[0].src = images[0] || layers[0].src;
    layers[0].classList.add('active');
    layers[1].classList.remove('active');
    activeLayer = 0;
    slideIndex = 0;

    card.style.transform = 'perspective(500px) rotateX(0deg) rotateY(0deg) scale(1)';
});

const DECODE_CHARS = "█▁";
 

const DECODE_FRAME_MS = 10;
 

const DECODE_SPEED = 2 / 5;
 
function initDecodeEffect(element) {
    
    if (!element.dataset.decodeValue) {
        element.dataset.decodeValue = element.textContent;
    }
 
    let interval = null;
 
    function trigger() {
        const original = element.dataset.decodeValue;
        let iteration = 0;
 
        clearInterval(interval);
 
        interval = setInterval(() => {
            element.textContent = original
                .split("")
                .map((char, index) => {
                    if (index < iteration) {
                        return original[index];
                    }
                    if (char === " ") return " "; 
                    return DECODE_CHARS[Math.floor(Math.random() * DECODE_CHARS.length)];
                })
                .join("");
 
            if (iteration >= original.length) {
                clearInterval(interval);
            }
 
            iteration += DECODE_SPEED;
        }, DECODE_FRAME_MS);
    }
 
 
    return trigger; 
}
 
function initAllDecodeEffects() {
    const selector = "h1, h2, h3, p";
    const elements = document.querySelectorAll(selector);
 
    elements.forEach((el) => {
        const trigger = initDecodeEffect(el);
        trigger(); 
    });
}
 
window.addEventListener("DOMContentLoaded", initAllDecodeEffects);