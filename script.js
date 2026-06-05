const track = document.getElementById('sliderTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const cards = document.querySelectorAll('.card');

let currentIndex = 0;

function updateSlider() {
    const cardWidth = cards[0].getBoundingClientRect().width;
    // Calculate total layout card step containing margins
    const gap = 20; 
    
    // Shift track to current position
    track.style.transform = `translateX(-${currentIndex * (cardWidth + gap)}px)`;
}

nextBtn.addEventListener('click', () => {
    const maxVisibleCards = window.innerWidth <= 600 ? 1 : window.innerWidth <= 900 ? 2 : 3;
    const maxIndex = cards.length - maxVisibleCards;
    
    if (currentIndex < maxIndex) {
        currentIndex++;
    } else {
        currentIndex = 0; // Loops back to the start index
    }
    updateSlider();
});

prevBtn.addEventListener('click', () => {
    const maxVisibleCards = window.innerWidth <= 600 ? 1 : window.innerWidth <= 900 ? 2 : 3;
    const maxIndex = cards.length - maxVisibleCards;

    if (currentIndex > 0) {
        currentIndex--;
    } else {
        currentIndex = maxIndex; // Loops to the end index
    }
    updateSlider();
});

// Re-adjust slider calculations natively on window resize
window.addEventListener('resize', () => {
    currentIndex = 0;
    updateSlider();
});
