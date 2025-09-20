// Function to show quiz results in a popup
window.showQuizPopup = function(score, total, lessonName) {
    // Remove existing popup if any
    const existingPopup = document.getElementById('quiz-popup');
    if (existingPopup) {
        existingPopup.remove();
    }

    // Create popup container
    const popup = document.createElement('div');
    popup.id = 'quiz-popup';
    popup.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
        font-family: Arial, sans-serif;
    `;

    // Create popup content
    const popupContent = document.createElement('div');
    popupContent.style.cssText = `
        background: white;
        padding: 30px;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        text-align: center;
        max-width: 400px;
        width: 90%;
        animation: popupFadeIn 0.3s ease-out;
    `;

    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes popupFadeIn {
            from { opacity: 0; transform: scale(0.8) translateY(-20px); }
            to { opacity: 1; transform: scale(1) translateY(0); }
        }
    `;
    document.head.appendChild(style);

    // Determine result styling
    const isPassed = score >= 2;
    const scoreColor = isPassed ? '#28a745' : '#dc3545';
    const bgColor = isPassed ? '#d4edda' : '#f8d7da';
    const borderColor = isPassed ? '#c3e6cb' : '#f5c6cb';

    popupContent.innerHTML = `
        <div style="margin-bottom: 20px;">
            <h2 style="color: #333; margin-bottom: 10px;">Hasil Quiz</h2>
            <h3 style="color: #666; margin-bottom: 20px;">${lessonName}</h3>
        </div>

        <div style="
            background: ${bgColor};
            color: ${isPassed ? '#155724' : '#721c24'};
            border: 2px solid ${borderColor};
            border-radius: 8px;
            padding: 20px;
            margin-bottom: 20px;
        ">
            <div style="font-size: 48px; font-weight: bold; color: ${scoreColor}; margin-bottom: 10px;">
                ${score}/${total}
            </div>
            <div style="font-size: 18px; margin-bottom: 10px;">
                ${isPassed ? '🎉 Selamat!' : '📚 Belajar Lagi'}
            </div>
            <div style="font-size: 16px;">
                ${isPassed ? 'Anda lulus lesson ini!' : 'Coba lagi untuk memahami materi dengan lebih baik.'}
            </div>
        </div>

        <div style="display: flex; gap: 10px; justify-content: center;">
            <button onclick="closeQuizPopup()" style="
                background: #007bff;
                color: white;
                border: none;
                padding: 12px 24px;
                border-radius: 6px;
                cursor: pointer;
                font-size: 16px;
                font-weight: 600;
            ">Tutup</button>
            ${!isPassed ? '<button onclick="location.reload()" style="background: #28a745; color: white; border: none; padding: 12px 24px; border-radius: 6px; cursor: pointer; font-size: 16px; font-weight: 600;">Coba Lagi</button>' : ''}
        </div>
    `;

    popup.appendChild(popupContent);
    document.body.appendChild(popup);

    // Close popup when clicking outside
    popup.addEventListener('click', function(e) {
        if (e.target === popup) {
            closeQuizPopup();
        }
    });
};

// Function to close quiz popup
window.closeQuizPopup = function() {
    const popup = document.getElementById('quiz-popup');
    if (popup) {
        popup.style.animation = 'popupFadeOut 0.3s ease-out forwards';
        setTimeout(() => {
            popup.remove();
        }, 300);
    }
};

// Updated quiz functions to use popup
window.checkQuiz1 = function() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    let score = 0;
    let total = 3;

    if (q1 && q1.value === 'b') score++;
    if (q2 && q2.value === 'b') score++;
    if (q3 && q3.value === 'b') score++;

    showQuizPopup(score, total, 'Lesson 1: Pengenalan Trading Forex');
};

window.checkQuiz2 = function() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    let score = 0;
    let total = 3;

    if (q1 && q1.value === 'b') score++;
    if (q2 && q2.value === 'b') score++;
    if (q3 && q3.value === 'b') score++;

    showQuizPopup(score, total, 'Lesson 2: Analisis Teknikal Dasar');
};

window.checkQuiz3 = function() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    let score = 0;
    let total = 3;

    if (q1 && q1.value === 'b') score++;
    if (q2 && q2.value === 'b') score++;
    if (q3 && q3.value === 'c') score++;

    showQuizPopup(score, total, 'Lesson 3: Manajemen Risiko');
};

window.checkQuiz4 = function() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    let score = 0;
    let total = 3;

    if (q1 && q1.value === 'b') score++;
    if (q2 && q2.value === 'b') score++;
    if (q3 && q3.value === 'b') score++;

    showQuizPopup(score, total, 'Lesson 4: Analisis Fundamental');
};

window.checkQuiz5 = function() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    let score = 0;
    let total = 3;

    if (q1 && q1.value === 'b') score++;
    if (q2 && q2.value === 'b') score++;
    if (q3 && q3.value === 'c') score++;

    showQuizPopup(score, total, 'Lesson 5: Strategi Trading');
};

window.checkQuiz6 = function() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    let score = 0;
    let total = 3;

    if (q1 && q1.value === 'b') score++;
    if (q2 && q2.value === 'b') score++;
    if (q3 && q3.value === 'b') score++;

    showQuizPopup(score, total, 'Lesson 6: Trading Saham');
};

window.checkQuiz7 = function() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    let score = 0;
    let total = 3;

    if (q1 && q1.value === 'a') score++;
    if (q2 && q2.value === 'b') score++;
    if (q3 && q3.value === 'b') score++;

    showQuizPopup(score, total, 'Lesson 7: Cryptocurrency Trading');
};

window.checkQuiz8 = function() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    let score = 0;
    let total = 3;

    if (q1 && q1.value === 'b') score++;
    if (q2 && q2.value === 'b') score++;
    if (q3 && q3.value === 'b') score++;

    showQuizPopup(score, total, 'Lesson 8: Trading Komoditas');
};

window.checkQuiz9 = function() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    let score = 0;
    let total = 3;

    if (q1 && q1.value === 'b') score++;
    if (q2 && q2.value === 'a') score++;
    if (q3 && q3.value === 'b') score++;

    showQuizPopup(score, total, 'Lesson 9: Psikologi Trading');
};

window.checkQuiz10 = function() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    let score = 0;
    let total = 3;

    if (q1 && q1.value === 'a') score++;
    if (q2 && q2.value === 'b') score++;
    if (q3 && q3.value === 'b') score++;

    showQuizPopup(score, total, 'Lesson 10: Platform Trading');
};

window.checkQuiz11 = function() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    let score = 0;
    let total = 3;

    if (q1 && q1.value === 'a') score++;
    if (q2 && q2.value === 'b') score++;
    if (q3 && q3.value === 'b') score++;

    showQuizPopup(score, total, 'Lesson 11: Regulasi & Legalitas');
};

window.checkQuiz12 = function() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    const q3 = document.querySelector('input[name="q3"]:checked');

    let score = 0;
    let total = 3;

    if (q1 && q1.value === 'b') score++;
    if (q2 && q2.value === 'b') score++;
    if (q3 && q3.value === 'b') score++;

    showQuizPopup(score, total, 'Lesson 12: Trading Plan');
};
