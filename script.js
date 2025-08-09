const quizData = [
    {
        question: "What year was MAC Cosmetics founded?",
        options: ["1984", "1990", "1975", "2001"],
        correct: 0,
        image: "images/lipsticks_neat.jpeg"
    },
    {
        question: "Which city was MAC founded in?",
        options: ["New York", "Toronto", "Paris", "London"],
        correct: 1,
        image: "images/lipsticks_brush.jpeg"
    },
    {
        question: "MAC's famous lipstick shade 'Ruby Woo' is known for being:",
        options: ["Glossy", "Matte", "Sheer", "Metallic"],
        correct: 1,
        image: "images/lipsticks_powder.jpg"
    },
    {
        question: "What does 'MAC' stand for?",
        options: ["Makeup And Color", "Make-up Art Cosmetics", "Makeup Artists' Choice", "Modern Artistic Cosmetics"],
        correct: 1,
        image: "images/liquid_lipsticks.webp"
    }
];

let currentQuiz = 0;
let score = 0;
let answers = Array(quizData.length).fill(null);

const quizContainer = document.getElementById("quiz");
const quizBox = document.getElementById("quiz-container");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");
const exitBtn = document.getElementById("exit-btn");

function loadQuiz(animationClass = "slide-in") {
    const currentData = quizData[currentQuiz];

    quizBox.classList.remove("slide-in", "slide-out");
    void quizBox.offsetWidth; // reset animation
    quizBox.classList.add(animationClass);

    quizContainer.innerHTML = `
        <img src="${currentData.image}" alt="Question Image" class="question-image">
        <h2>${currentData.question}</h2>
        ${currentData.options.map((opt, i) => `
            <div>
                <input type="radio" name="answer" id="opt${i}" value="${i}" ${answers[currentQuiz] === i ? "checked" : ""}>
                <label for="opt${i}">${opt}</label>
            </div>
        `).join("")}
    `;
}

nextBtn.addEventListener("click", () => {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (selected) {
        answers[currentQuiz] = parseInt(selected.value);
        if (parseInt(selected.value) === quizData[currentQuiz].correct) {
            score++;
        }
    }

    if (currentQuiz < quizData.length - 1) {
        currentQuiz++;
        loadQuiz("slide-in");
    } else {
        showResults();
    }
});

prevBtn.addEventListener("click", () => {
    if (currentQuiz > 0) {
        currentQuiz--;
        loadQuiz("slide-out");
    }
});

exitBtn.addEventListener("click", () => {
    quizContainer.innerHTML = `<h2>Quiz Closed</h2><p>Hope to see you again! 💖</p>`;
    document.querySelector(".button-row").style.display = "none";
});

function showResults() {
    let resultsHTML = `<h2>You scored ${score} out of ${quizData.length}</h2><ul>`;
    quizData.forEach((q, index) => {
        const userAnswer = answers[index] !== null ? q.options[answers[index]] : "No answer";
        const correctAnswer = q.options[q.correct];
        resultsHTML += `
            <li>
                <strong>Q${index + 1}:</strong> ${q.question}<br>
                Your answer: ${userAnswer} <br>
                Correct answer: <span style="color:green">${correctAnswer}</span>
            </li>
            <br>
        `;
    });
    resultsHTML += `</ul>`;
    quizContainer.innerHTML = resultsHTML;
    document.querySelector(".button-row").style.display = "none";
}

loadQuiz();
