const startBtn = document.getElementById('start');
const startSection = document.getElementById('startSection');
const quizSection = document.getElementById('quizSection');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const nextBtn = document.getElementById('nextBtn');
const progress = document.getElementById('progress');
const timerDisplay = document.getElementById('timer');

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let timer;
let timeLeft = 10;

// Quiz data
const quizdata = [
  { question: "What does HTML stand for?", 
    options: ["Hyper Text Markup Language","Home Tool Markup Language","Hyperlinks Text Management Language","Hyper Transfer Markup Language"], 
    answer: 0 
  },
  { question: "What does CSS stand for?", 
    options: ["Colorful Style Sheets","Cascading Style Sheets","Computer Style System","Creative Style Syntax"], 
    answer: 1 
  },
  { question: "Which of the following is a JavaScript framework?", 
    options: ["Django","Laravel","Flask","React"], 
    answer: 3 
  },
  { question: "Which tag is used to insert an image in HTML?", 
    options: ["<img>","<image>","<pic>","<src>"], 
    answer: 0 
  },
  { question: "Inside which HTML element do we put JavaScript code?", 
    options: ["<javascript>","<js>","<script>","<code>"], 
    answer: 2 
  },
];

// Start button click
startBtn.addEventListener('click', () => {
  startSection.style.display = 'none';
  quizSection.style.display = 'block';
  loadQuestion();
});

// Load question
function loadQuestion() {
  const q = quizdata[currentQuestion];
  questionText.textContent = q.question;
  progress.textContent = `Q${currentQuestion + 1}/${quizdata.length}`;

  optionsContainer.innerHTML = "";
  selectedAnswer = null;

  q.options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.className = "btn btn-outline-primary d-block w-100 my-2";
    btn.textContent = opt;
    btn.onclick = () => {
      selectedAnswer = index;
      [...optionsContainer.children].forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      nextBtn.disabled = false;
    };
    optionsContainer.appendChild(btn);
  });

  nextBtn.disabled = true;
  startTimer();
}

// Timer
function startTimer() {
  clearInterval(timer);
  timeLeft = 10;
  timerDisplay.textContent = `${timeLeft}s`;

  timer = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timer);
      // move to next question automatically
      currentQuestion++;
      if (currentQuestion < quizdata.length) {
        loadQuestion();
      } else {
        showResult();
      }
    }
  }, 1000);
}

//--------- Next button click---------
nextBtn.addEventListener('click', () => {
  clearInterval(timer);
  if (selectedAnswer === quizdata[currentQuestion].answer) {
    score++;
  }
  currentQuestion++;
  if (currentQuestion < quizdata.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

// Show result
function showResult() {
  quizSection.innerHTML = `
    <div class="text-center">
      <h2>Quiz Completed!</h2>
      <p>Your Score: <strong>${score}/${quizdata.length}</strong></p>
      <button class="btn btn-primary" onclick="location.reload()">Restart</button>
    </div>
  `;
}
