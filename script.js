let questions = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "Hyper Text Marketing Language", "Hyper Tool Markup Language"],
        answer: 1
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "JQuery", "CSS", "XML"],
        answer: 2
    },
    {
        question: "Which is not a programming language?",
        options: ["Python", "Java", "HTML", "C++"],
        answer: 2
    },
    {
        question: "JavaScript is mainly used for?",
        options: ["Styling", "Database", "Web page logic", "Server hosting"],
        answer: 2
    },
    {
        question: "Which runs directly in the browser?",
        options: ["Java", "Python", "C", "JavaScript"],
        answer: 3
    }
];

let currentIndex = 0;
let score = 0;
let selectedOptionIndex = null;

function startQuiz() {
    document.getElementById("startScreen").classList.add("hidden");
    document.getElementById("quizScreen").classList.remove("hidden");
    loadQuestion();
}

function loadQuestion() {
    selectedOptionIndex = null;
    document.getElementById("questionText").innerText = questions[currentIndex].question;

    let options = document.querySelectorAll("#optionsList li");
    options.forEach((option, index) => {
        option.innerText = questions[currentIndex].options[index];
        option.classList.remove("selected");
    });
}

function selectOption(element) {
    let options = document.querySelectorAll("#optionsList li");
    options.forEach(option => option.classList.remove("selected"));
    element.classList.add("selected");
    selectedOptionIndex = Array.from(options).indexOf(element);
}

function nextQuestion() {
    if (selectedOptionIndex === null) {
        alert("Please select an option");
        return;
    }

    if (selectedOptionIndex === questions[currentIndex].answer) {
        score++;
    }

    currentIndex++;

    if (currentIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quizScreen").classList.add("hidden");
    document.getElementById("resultScreen").classList.remove("hidden");
    document.getElementById("finalScore").innerText =
        "Your Score: " + score + " / " + questions.length;
}
