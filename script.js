const questions = [
  { word: "Water",   options: ["पानी", "आग", "हवा", "मिट्टी"], answer: "पानी" },
  { word: "Book",    options: ["कलम", "किताब", "मेज़", "दरवाज़ा"], answer: "किताब" },
  { word: "Friend",  options: ["दुश्मन", "शिक्षक", "दोस्त", "पड़ोसी"], answer: "दोस्त" },
  { word: "Sun",     options: ["चाँद", "तारा", "बादल", "सूरज"], answer: "सूरज" },
  { word: "School",  options: ["विद्यालय", "अस्पताल", "बाज़ार", "बगीचा"], answer: "विद्यालय" },
  { word: "Mother",  options: ["पिता", "माता", "बहन", "भाई"], answer: "माता" },
  { word: "Tree",    options: ["फूल", "पत्ता", "पेड़", "घास"], answer: "पेड़" },
  { word: "Moon",    options: ["सूरज", "चाँद", "आसमान", "धरती"], answer: "चाँद" },
  { word: "House",   options: ["घर", "सड़क", "नदी", "पहाड़"], answer: "घर" },
  { word: "Food",    options: ["कपड़ा", "पानी", "खाना", "दवा"], answer: "खाना" }
];
let current = 0;
let score = 0;

function showQuestion() {
  const q = questions[current];
  document.getElementById("word").textContent = q.word;
  const box = document.getElementById("options");
  box.innerHTML = "";
  q.options.forEach(function (opt) {
    const b = document.createElement("button");
    b.textContent = opt;
    b.onclick = function () { check(opt, b); };
    box.appendChild(b);
  });
}

function check(choice, clicked) {
  const correct = questions[current].answer;
  document.querySelectorAll("#options button").forEach(function (b) {
    b.disabled = true;
    if (b.textContent === correct) b.classList.add("right");
  });
  if (choice === correct) {
    score++;
  } else {
    clicked.classList.add("wrong");
  }
  setTimeout(next, 1000);
}

function next() {
  current++;
  if (current < questions.length) {
    showQuestion();
  } else {
    document.getElementById("word").textContent = "Quiz khatam!";
    document.getElementById("options").innerHTML = "";
    document.getElementById("result").textContent =
      "Aapka score: " + score + "/" + questions.length;
  }
}

showQuestion();
