let quizzes = [];
let currentQuiz = null;
let currentIndex = 0;
let score = 0;

function goHome() {
  showSection("home");
}

function showSection(id) {
  document.querySelectorAll('.container').forEach(div => div.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}

function showCreateQuiz() {
  showSection("create-quiz");
  document.getElementById('quiz-title').value = '';
  document.getElementById('questions').innerHTML = '';
  addQuestion();
}

function addQuestion() {
  const index = document.querySelectorAll('.question-block').length;
  const block = document.createElement('div');
  block.className = 'question-block';
  block.innerHTML = `
    <textarea placeholder="Question ${index + 1}" class="q-text"></textarea>
    <input type="text" placeholder="Option A" class="opt-a"/>
    <input type="text" placeholder="Option B" class="opt-b"/>
    <input type="text" placeholder="Option C" class="opt-c"/>
    <input type="text" placeholder="Option D" class="opt-d"/>
    <select class="correct">
      <option value="">Correct Answer</option>
      <option value="A">A</option>
      <option value="B">B</option>
      <option value="C">C</option>
      <option value="D">D</option>
    </select>
  `;
  document.getElementById('questions').appendChild(block);
}

function saveQuiz() {
  const title = document.getElementById('quiz-title').value.trim();
  const blocks = document.querySelectorAll('.question-block');
  const questions = [];

  blocks.forEach(block => {
    const question = block.querySelector('.q-text').value;
    const a = block.querySelector('.opt-a').value;
    const b = block.querySelector('.opt-b').value;
    const c = block.querySelector('.opt-c').value;
    const d = block.querySelector('.opt-d').value;
    const correct = block.querySelector('.correct').value;

    if (question && a && b && c && d && correct) {
      questions.push({
        question,
        options: { A: a, B: b, C: c, D: d },
        correct
      });
    }
  });

  if (title && questions.length > 0) {
    quizzes.push({ title, questions });
    alert("Quiz saved successfully!");
    goHome();
  } else {
    alert("Please fill out all fields.");
  }
}

function showQuizList() {
  showSection("quiz-list");
  const list = document.getElementById('quiz-items');
  list.innerHTML = '';
  quizzes.forEach((qz, idx) => {
    const li = document.createElement('li');
    li.innerHTML = `<span class="quiz-title">${qz.title}</span> 
      <button class="btn" onclick="startQuiz(${idx})">Start</button>`;
    list.appendChild(li);
  });
}

function startQuiz(index) {
  currentQuiz = quizzes[index];
  currentIndex = 0;
  score = 0;
  showSection("take-quiz");
  document.getElementById('take-title').textContent = currentQuiz.title;
  showQuestion();
}

function showQuestion() {
  const q = currentQuiz.questions[currentIndex];
  const container = document.getElementById('quiz-question');
  container.innerHTML = `<p><strong>${q.question}</strong></p>`;
  for (let key in q.options) {
    const div = document.createElement('div');
    div.className = 'option';
    div.textContent = `${key}: ${q.options[key]}`;
    div.onclick = () => selectAnswer(key, div);
    container.appendChild(div);
  }
}

function selectAnswer(selected, div) {
  const correct = currentQuiz.questions[currentIndex].correct;
  if (selected === correct) {
    score++;
    div.classList.add('correct');
  } else {
    div.classList.add('wrong');
  }

  // Disable other options
  document.querySelectorAll('.option').forEach(opt => {
    opt.onclick = null;
  });
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex < currentQuiz.questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  showSection("quiz-result");
  document.getElementById('score').textContent = `You scored ${score} out of ${currentQuiz.questions.length}`;
}
