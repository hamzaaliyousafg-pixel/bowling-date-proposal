// Store answers
let answers = {
    question1: '',
    question2: '',
    question3: '',
    question4: ''
};

let currentQuestion = 0;
const totalQuestions = 4;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    showScreen('welcomeScreen');
    updateProgressBar(0);
});

// Navigation
function goToQuestion(questionNum) {
    currentQuestion = questionNum;
    updateProgressBar(questionNum - 1);
    
    // Hide all screens with animation
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active', 'exit-left', 'exit-right');
    });
    
    // Show new screen
    setTimeout(() => {
        showScreen(`question${questionNum}Screen`);
    }, 300);
}

function showScreen(screenId) {
    const screen = document.getElementById(screenId);
    if (screen) {
        screen.classList.add('active');
    }
}

// Update progress bar
function updateProgressBar(questionNum) {
    const percentage = ((questionNum) / totalQuestions) * 100;
    document.getElementById('progressBar').style.width = percentage + '%';
}

// Question 1 Answer
function answer1(answer) {
    answers.question1 = answer;
    
    if (answer === 'Yes') {
        goToQuestion(2);
    } else {
        // Make the No button float away
        const noBtn = document.getElementById('noBtn');
        noBtn.style.pointerEvents = 'none';
        noBtn.style.position = 'fixed';
        
        // Move it randomly
        const randomX = Math.random() * 300 - 150;
        const randomY = Math.random() * 300 - 150;
        noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
        
        setTimeout(() => {
            answer1('Yes');
        }, 1000);
    }
}

// Question 2 Answer
function answer2(answer) {
    answers.question2 = answer;
    goToQuestion(3);
}

// Question 3 Answer
function answer3(answer) {
    answers.question3 = answer;
    
    // Visual feedback - highlight selected button
    document.querySelectorAll('.restaurant-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    event.target.classList.add('selected');
    
    // Move to next question after a brief delay
    setTimeout(() => {
        goToQuestion(4);
    }, 400);
}

// Submit Form
function submitForm() {
    const dessertInput = document.getElementById('dessertInput');
    answers.question4 = dessertInput.value || 'No specific suggestions';
    
    // Validate
    if (!answers.question1 || !answers.question2 || !answers.question3) {
        alert('Please answer all questions!');
        return;
    }
    
    // Send email
    sendEmail();
    
    // Show success screen
    currentQuestion = 5;
    updateProgressBar(totalQuestions);
    
    // Hide current screen
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    setTimeout(() => {
        showScreen('successScreen');
        createConfetti();
    }, 300);
}

// Send Email via FormSubmit
function sendEmail() {
    const emailData = {
        name: 'Aneesa',
        question1: answers.question1,
        question2: answers.question2,
        question3: answers.question3,
        question4: answers.question4,
        timestamp: new Date().toLocaleString()
    };
    
    // Using FormSubmit service (free, no backend needed)
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = 'https://formsubmit.co/hamza.yousaf.spm@outlook.com';
    form.style.display = 'none';
    
    // Add fields
    const fields = {
        'Name': 'Aneesa',
        'Bowling': emailData.question1,
        'Pickup': emailData.question2,
        'Restaurant': emailData.question3,
        'Dessert Suggestion': emailData.question4,
        'Submitted': emailData.timestamp,
        '_captcha': 'false'
    };
    
    for (const [key, value] of Object.entries(fields)) {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = value;
        form.appendChild(input);
    }
    
    document.body.appendChild(form);
    form.submit();
    document.body.removeChild(form);
}

// Create Confetti
function createConfetti() {
    const container = document.getElementById('confetti');
    const colors = ['#ff69b4', '#ffc0cb', '#ff9fd5', '#fff9f0', '#ffeef8'];
    
    // Create multiple confetti pieces
    for (let i = 0; i < 80; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animation = `confettiFall ${2 + Math.random() * 1}s ease-in forwards`;
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        
        // Random shapes
        if (Math.random() > 0.5) {
            confetti.style.borderRadius = '50%';
        } else {
            confetti.style.borderRadius = '2px';
        }
        
        container.appendChild(confetti);
    }
    
    // Play celebration sounds (if supported)
    celebrationAnimation();
}

// Celebration animation with scale
function celebrationAnimation() {
    const emoji = document.querySelector('.bowling-emoji.large');
    if (emoji) {
        emoji.style.animation = 'bounce 0.5s ease-in-out 3';
    }
}

// Mobile responsiveness - ensure touch events work
document.addEventListener('touchend', (e) => {
    if (e.target.classList.contains('btn') || e.target.classList.contains('restaurant-btn')) {
        e.target.style.transform = 'scale(0.98)';
        setTimeout(() => {
            e.target.style.transform = '';
        }, 100);
    }
});