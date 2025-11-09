// Вопросы для викторины
const quizQuestions = [
    {
        question: "Какая планета самая большая в Солнечной системе?",
        options: ["Земля", "Марс", "Юпитер", "Сатурн"],
        correct: 2
    },
    {
        question: "Какой химический элемент обозначается символом 'O'?",
        options: ["Золото", "Кислород", "Олово", "Осмий"],
        correct: 1
    },
    {
        question: "Кто написал роман 'Война и мир'?",
        options: ["Федор Достоевский", "Лев Толстой", "Антон Чехов", "Иван Тургенев"],
        correct: 1
    },
    {
        question: "Какая самая длинная река в мире?",
        options: ["Амазонка", "Нил", "Янцзы", "Миссисипи"],
        correct: 0
    },
    {
        question: "В каком году человек впервые ступил на Луну?",
        options: ["1965", "1969", "1971", "1975"],
        correct: 1
    },
    {
        question: "Какой язык программирования считается 'языком веба'?",
        options: ["Python", "Java", "JavaScript", "C++"],
        correct: 2
    },
    {
        question: "Сколько континентов на Земле?",
        options: ["5", "6", "7", "8"],
        correct: 2
    },
    {
        question: "Кто изобрел телефон?",
        options: ["Томас Эдисон", "Александр Грэхем Белл", "Никола Тесла", "Гульельмо Маркони"],
        correct: 1
    },
    {
        question: "Какая самая высокая гора в мире?",
        options: ["Килиманджаро", "Эверест", "Мак-Кинли", "Аконкагуа"],
        correct: 1
    },
    {
        question: "Какой газ преобладает в атмосфере Земли?",
        options: ["Кислород", "Углекислый газ", "Азот", "Водород"],
        correct: 2
    }
];

// Элементы DOM
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionElement = document.getElementById('question');
const optionsContainer = document.getElementById('options-container');
const currentQuestionElement = document.getElementById('current-question');
const progressBar = document.getElementById('progress-bar');
const scoreElement = document.getElementById('score');
const resultMessageElement = document.getElementById('result-message');

// Переменные игры
let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;

// Начало игры
function startGame() {
    currentQuestionIndex = 0;
    score = 0;
    showScreen(gameScreen);
    showQuestion();
}

// Отображение вопроса
function showQuestion() {
    resetState();
    const question = quizQuestions[currentQuestionIndex];
    questionElement.textContent = question.question;
    currentQuestionElement.textContent = currentQuestionIndex + 1;

    progressBar.style.width = `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%`;

    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option-btn');
        button.addEventListener('click', () => selectOption(button, index));
        optionsContainer.appendChild(button);
    });
}

function resetState() {
    nextBtn.style.display = 'none';
    optionsContainer.innerHTML = '';
    selectedOption = null;
}

function selectOption(button, index) {
    if (selectedOption !== null) return;

    selectedOption = index;
    const question = quizQuestions[currentQuestionIndex];
    const options = document.querySelectorAll('.option-btn');
    options.forEach((opt, i) => {
        if (i === question.correct) opt.classList.add('correct');
        else if (i === index && i !== question.correct) opt.classList.add('incorrect');
        opt.disabled = true;
    });

    if (index === question.correct) score++;
    nextBtn.style.display = 'block';
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) showQuestion();
    else showResults();
}

function showResults() {
    showScreen(resultScreen);
    scoreElement.textContent = score;

    if (score === quizQuestions.length)
        resultMessageElement.textContent = "Потрясающе! Вы настоящий эксперт!";
    else if (score >= quizQuestions.length * 0.7)
        resultMessageElement.textContent = "Отличный результат! Вы хорошо разбираетесь в разных темах!";
    else if (score >= quizQuestions.length * 0.5)
        resultMessageElement.textContent = "Хороший результат! Есть куда стремиться!";
    else
        resultMessageElement.textContent = "Не расстраивайтесь! Попробуйте еще раз!";
}

function showScreen(screen) {
    startScreen.classList.remove('active');
    gameScreen.classList.remove('active');
    resultScreen.classList.remove('active');
    screen.classList.add('active');
}

// События
startBtn.addEventListener('click', startGame);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', () => showScreen(startScreen));
