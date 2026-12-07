const questions = [
  {
    text: "Creamy or refreshing?",
    choices: [["creamy", "Creamy"], ["refreshing", "Refreshing"]],
  },
  {
    text: "Caffeine or no caffeine?",
    choices: [["caffeine", "Caffeine"], ["no-caffeine", "No caffeine"]],
  },
  {
    text: "Sweet treat or something light?",
    choices: [["sweet", "Sweet treat"], ["light", "Something light"]],
  },
];

// Each key is the three answer values in order, separated by slashes.
const recommendations = {
  "creamy/caffeine/sweet": {
    name: "Roasted Brown Sugar Pearl Milk Tea",
    medium: "$5.75", large: "$6.75",
    cup: "cup", color: "#b07a4f",
    reason: "Roasted brown sugar and chewy pearls make this a rich, creamy pick.",
  },
  "creamy/caffeine/light": {
    name: "Cheese Black Tea",
    medium: "$4.95", large: "$5.95",
    cup: "cup-foam", color: "#8a4f2a",
    reason: "Try this if you want a tea-forward sip with a creamy finish.",
  },
  "creamy/no-caffeine/sweet": {
    name: "Taro Crème Frappe",
    medium: "$6.75",
    cup: "cup-frappe", color: "#b49ad6",
    reason: "This blended taro drink is an option when you're craving a creamy treat.",
  },
  "creamy/no-caffeine/light": {
    name: "Butterfly Pea Flower Pearl Coco Jelly Milk Tea",
    medium: "$5.50", large: "$6.50",
    cup: "cup", color: "#6f7fd8",
    reason: "If you like milk tea with texture, this one comes with pearls and coco jelly.",
    caffeineFree: true,
  },
  "refreshing/caffeine/sweet": {
    name: "Passion Fruit Green Tea",
    medium: "$4.95", large: "$5.95",
    cup: "cup-fruit", color: "#f2a03d",
    reason: "Passion fruit gives this green tea a bright, fruity flavor.",
  },
  "refreshing/caffeine/light": {
    name: "Seasons Tea",
    medium: "$4.25", large: "$5.25",
    cup: "cup-fruit", color: "#d9a24a",
    reason: "Reach for this when you want the tea flavor to come through.",
  },
  "refreshing/no-caffeine/sweet": {
    name: "Mango Frappe",
    medium: "$6.75",
    cup: "cup-frappe", color: "#f2b04a",
    reason: "This cold, blended mango drink fits a craving for something sweet and refreshing.",
  },
  "refreshing/no-caffeine/light": {
    name: "Strawberry Yogurt",
    medium: "$6.75",
    cup: "cup-frappe", color: "#f2a0a8",
    reason: "Strawberry and yogurt give this drink a fruity, tangy finish.",
  },
};

const answers = [];
const questionPanel = document.querySelector("#finder-questions");
const resultPanel = document.querySelector("#finder-result");
const questionHeading = document.querySelector("#finder-question");
const resultHeading = document.querySelector("#finder-drink");
const answerButtons = questionPanel.querySelectorAll(".finder-choices button");
const stepLabel = document.querySelector("#finder-step");
const progressBar = document.querySelector("#finder-progress");
const backButton = document.querySelector("#finder-back");
const resetButton = document.querySelector("#finder-reset");
const cup = document.querySelector("#finder-cup");
const mediumPrice = document.querySelector("#finder-medium");
const largePrice = document.querySelector("#finder-large");
const caffeineNote = document.querySelector("#finder-caffeine");

function showQuestion(moveFocus = true) {
  const question = questions[answers.length];
  stepLabel.textContent = `Question ${answers.length + 1} of ${questions.length}`;
  progressBar.value = answers.length + 1;
  questionHeading.textContent = question.text;
  answerButtons.forEach((button, index) => {
    button.textContent = question.choices[index][1];
  });
  backButton.hidden = answers.length === 0;
  resultPanel.hidden = true;
  questionPanel.hidden = false;
  if (moveFocus) questionHeading.focus();
  window.ScrollTrigger?.refresh();
}

function showRecommendation() {
  const drink = recommendations[answers.join("/")];
  resultHeading.textContent = drink.name;
  document.querySelector("#finder-reason").textContent = drink.reason;
  cup.style.color = drink.color;
  cup.querySelector("use").setAttribute("href", `#${drink.cup}`);
  mediumPrice.textContent = `Medium ${drink.medium}`;
  largePrice.textContent = drink.large ? `Large ${drink.large}` : "";
  largePrice.hidden = !drink.large;

  caffeineNote.hidden = answers[1] !== "no-caffeine";
  caffeineNote.textContent = drink.caffeineFree
    ? "Labeled caffeine-free on the menu."
    : "Ask Daboba staff to confirm caffeine content.";

  questionPanel.hidden = true;
  resultPanel.hidden = false;
  resultHeading.focus();
  window.ScrollTrigger?.refresh();
}

answerButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    answers.push(questions[answers.length].choices[index][0]);
    if (answers.length === questions.length) {
      showRecommendation();
    } else {
      showQuestion();
    }
  });
});

backButton.addEventListener("click", () => {
  answers.pop();
  showQuestion();
});

resetButton.addEventListener("click", () => {
  answers.length = 0;
  showQuestion();
});

document.querySelector("#finder-fallback").hidden = true;
showQuestion(false);
