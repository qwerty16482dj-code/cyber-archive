// --- ЧАСТЬ 1: МАТРИЧНЫЙ ФОН ---
const canvas = document.getElementById('matrix-bg');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const letters = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const fontSize = 16;
const columns = canvas.width / fontSize;
const drops = [];

for (let i = 0; i < columns; i++) {
    drops[i] = 1;
}

function drawMatrix() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#0F0';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
        const text = letters.charAt(Math.floor(Math.random() * letters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}
setInterval(drawMatrix, 33);


// --- ЧАСТЬ 2: МОДАЛЬНЫЕ ОКНА (ИСТОРИИ) ---
const modal = document.getElementById('cyber-modal');
const modalTitle = document.getElementById('modal-title-text');
const modalBody = document.getElementById('modal-desc-text');
const closeBtn = document.querySelector('.close-btn');
const entries = document.querySelectorAll('.archive-entry');

// Функция открытия окна
function openModal(title, text) {
    modalTitle.textContent = title;
    modalBody.innerHTML = text; // innerHTML позволяет использовать теги <br>
    modal.classList.add('active');
}

// Функция закрытия окна
function closeModal() {
    modal.classList.remove('active');
}

// Вешаем клик на каждую запись
entries.forEach(entry => {
    entry.addEventListener('click', () => {
        // Берем данные из HTML-атрибутов
        const title = entry.getAttribute('data-title');
        const text = entry.getAttribute('data-full-text');
        openModal(title, text);
    });
});

// Закрытие по крестику
closeBtn.addEventListener('click', closeModal);

// Закрытие по клику в пустоту
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});