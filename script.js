const quiz = [
    {
        question: "1. Which language is used for web page styling?",
        options: ["HTML", "CSS", "JavaScript", "Python"],
        answer: "CSS"
    },
    {
        question: "2. Which company developed JavaScript?",
        options: ["Google", "Microsoft", "Netscape", "Apple"],
        answer: "Netscape"
    },
    {
        question: "3. Which method is used to select an HTML element by ID?",
        options: [
            "querySelectorAll()",
            "getElementById()",
            "getElementsByClassName()",
            "createElement()"
        ],
        answer: "getElementById()"
    }
];

let currentQuestion = 0;
let score = 0;

const question = document.getElementById("question");
const options = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const error = document.getElementById("error");

function loadQuestion() {

    error.textContent = "";

    const q = quiz[currentQuestion];

    question.textContent = q.question;

    options.innerHTML = "";

    q.options.forEach(option => {

        const div = document.createElement("div");
        div.classList.add("option");

        div.innerHTML = `
            <label>
                <input type="radio" name="answer" value="${option}">
                ${option}
            </label>
        `;

        options.appendChild(div);

    });

    if (currentQuestion === quiz.length - 1) {
        nextBtn.textContent = "Finish";
    } else {
        nextBtn.textContent = "Next";
    }
}

nextBtn.addEventListener("click", () => {

    const selected = document.querySelector('input[name="answer"]:checked');

    if (!selected) {
        error.textContent = "Please select an answer before proceeding.";
        return;
    }

    if (selected.value === quiz[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < quiz.length) {
        loadQuestion();
    } else {

        document.querySelector(".quiz-container").innerHTML = `
            <h2>Quiz Completed!</h2>
            <h3>Your Score: ${score} / ${quiz.length}</h3>
            <button onclick="location.reload()">Restart Quiz</button>
        `;
    }

});

loadQuestion();
