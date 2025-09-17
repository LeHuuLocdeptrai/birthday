// Bong bóng 🎈
const bubblesContainer = document.querySelector('.bubbles');
for (let i = 0; i < 20; i++) {
  const bubble = document.createElement('div');
  bubble.classList.add('bubble');
  const size = Math.random() * 40 + 20; // 20px - 60px
  bubble.style.width = `${size}px`;
  bubble.style.height = `${size}px`;
  bubble.style.left = `${Math.random() * 100}%`;
  bubble.style.animationDuration = `${8 + Math.random() * 8}s`;
  bubblesContainer.appendChild(bubble);
}

// Sao ✨
const starsContainer = document.querySelector('.stars');
for (let i = 0; i < 50; i++) {
  const star = document.createElement('div');
  star.classList.add('star');
  star.style.top = `${Math.random() * 100}%`;
  star.style.left = `${Math.random() * 100}%`;
  star.style.animationDuration = `${1 + Math.random() * 2}s`;
  starsContainer.appendChild(star);
}
