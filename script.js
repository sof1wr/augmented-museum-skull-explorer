const quizQuestions = [
  {
    question: "Which muscle surrounds the eye and is responsible for blinking?",
    options: [
      "Frontalis muscle",
      "Orbicularis oculi muscle",
      "Platysma muscle",
      "Buccinator muscle",
    ],
    correct: 1,
  },
  {
    question: "What is the main bone located at the forehead area?",
    options: ["Mandible", "Nasal bone", "Frontal bone", "Zygomatic bone"],
    correct: 2,
  },
  {
    question: "The zygomatic major muscle helps with which facial expression?",
    options: ["Frowning", "Smiling", "Blinking", "Pursing lips"],
    correct: 1,
  },
  {
    question: "Which muscle is responsible for raising the upper lip?",
    options: [
      "Mentalis muscle",
      "Levator labii superioris muscle",
      "Depressor anguli oris muscle",
      "Risorius muscle",
    ],
    correct: 1,
  },
  {
    question:
      "Which part of the skull contains the orbital surface of the frontal bone?",
    options: [
      "Temporal bone",
      "Nasal bone",
      "Ethmoid bone",
      "Eye socket (orbit)",
    ],
    correct: 3,
  },
  {
    question: "What is the function of the buccinator muscle?",
    options: [
      "Closes the eyes",
      "Smiling",
      "Sucking and compressing the cheek",
      "Wrinkling the forehead",
    ],
    correct: 2,
  },
  {
    question:
      "What is the connective tissue that connects the frontal belly and occipital belly called?",
    options: [
      "Galea aponeurotica",
      "Temporal fascia",
      "Zygomatic process",
      "Masseter fascia",
    ],
    correct: 0,
  },
  {
    question:
      "Which muscle forms the lower part of the neck and contributes to expressions of surprise or horror?",
    options: [
      "Platysma muscle",
      "Sternocleidomastoid muscle",
      "Levator labii superioris muscle",
      "Orbicularis oris muscle",
    ],
    correct: 0,
  },
  {
    question:
      "Which muscle's orbital part is primarily involved in tightly closing the eyes?",
    options: [
      "Procerus muscle",
      "Corrugator supercilii muscle",
      "Orbicularis oculi muscle",
      "Mentalis muscle",
    ],
    correct: 2,
  },
  {
    question: "The infraorbital foramen is located in which bone?",
    options: ["Maxilla", "Sphenoid bone", "Ethmoid bone", "Mandible"],
    correct: 0,
  },
];

function loadQuiz() {
  const quizContainer = document.getElementById("quiz-container");
  quizContainer.innerHTML = ""; // Clear previous content

  quizQuestions.forEach((question, index) => {
    const questionBlock = document.createElement("div");
    questionBlock.classList.add("question-block");

    const questionText = document.createElement("p");
    questionText.textContent = `${index + 1}. ${question.question}`;
    questionBlock.appendChild(questionText);

    question.options.forEach((option, optIndex) => {
      const optionButton = document.createElement("button");
      optionButton.classList.add("button", "option-button");
      optionButton.textContent = option;
      optionButton.onclick = () => handleAnswer(index, optIndex, optionButton);
      questionBlock.appendChild(optionButton);
    });

    quizContainer.appendChild(questionBlock);
  });
}

function handleAnswer(questionIndex, optionIndex, button) {
  const isCorrect = optionIndex === quizQuestions[questionIndex].correct;
  button.style.backgroundColor = isCorrect ? "green" : "red";
  button.style.color = "#fff";
  button.disabled = true;

  // Disable all other options for this question
  const questionBlock = button.parentElement;
  const buttons = questionBlock.querySelectorAll(".option-button");
  buttons.forEach((btn) => (btn.disabled = true));
}

document.getElementById("quizHeadAndSkull").addEventListener("show", loadQuiz);

function showScene(sceneId) {
  // Hide all scenes
  const scenes = document.querySelectorAll(".container");
  scenes.forEach((scene) => scene.classList.add("hidden"));

  // Show the selected scene
  const targetScene = document.getElementById(sceneId);
  targetScene.classList.remove("hidden");

  // Manage AR scene activation
  if (sceneId === "ar") {
    createARScene();
  } else if (document.getElementById("arContainer").innerHTML !== "") {
    destroyARScene();
  }

  // Load quiz content when entering the quiz scene
  if (sceneId === "quizHeadAndSkull") {
    loadQuiz(); // Ensure this function runs when the quiz scene is displayed
  }
}

function createARScene() {
  const arContainer = document.getElementById("arContainer");
  if (!arContainer.querySelector("a-scene")) {
    arContainer.innerHTML = ` 
            <a-scene embedded arjs> 
              <a-marker preset="custom" type="pattern" url="https://cdn.glitch.global/c77a983d-cb5d-4c50-bb6a-0301f24cd1cc/hiro%20marker.png?v=1733190187194"> 
                <a-entity 
                  gltf-model="https://cdn.glitch.global/c77a983d-cb5d-4c50-bb6a-0301f24cd1cc/skull.obj?v=1733186824471" 
                  scale="0.5 0.5 0.5" 
                  position="0 0 0" 
                  animation="property: rotation; to: 0 360 0; loop: true; dur: 5000"> 
                </a-entity> 
              </a-marker> 
              <a-entity camera></a-entity> 
            </a-scene>`;
  }
}

function destroyARScene() {
  const arContainer = document.getElementById("arContainer");
  const arScene = arContainer.querySelector("a-scene");
  if (arScene) {
    arScene.parentNode.removeChild(arScene);
  }
}

function exitApp() {
  alert("Exiting the app");
}
