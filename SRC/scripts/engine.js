const state = {
  view: {
    squares: document.querySelectorAll(".square"),
    timeLeft: document.querySelector("#time-left"),
    score: document.querySelector("#score"),
    bgMusic: document.getElementById("bg-music")
  },
  values: {
    gameVelocity: 1000,
    hitPosition: null,
    result: 0,
    currentTime: 30,
  },
  actions: {
    timerId: null,
    countDownTimerId: null,
  },
};

const hitSound = document.getElementById("hit-sound");
hitSound.volume = 0.5;
const missSound = document.getElementById("miss-sound");
missSound.volume = 0.5;

function randomSquare() {
  state.view.squares.forEach(square => square.classList.remove("enemy"));
  let randomNumber = Math.floor(Math.random() * 9);
  let chosenSquare = state.view.squares[randomNumber];
  chosenSquare.classList.add("enemy");
  state.values.hitPosition = chosenSquare.id;
}

function addListenerHitBox() {
  state.view.squares.forEach(square => {
    square.addEventListener("click", () => {
      if (square.id === state.values.hitPosition) {
        state.values.result++;
        state.view.score.textContent = state.values.result;
        state.values.hitPosition = null;
        hitSound.currentTime = 0;
        hitSound.play();
        state.view.score.classList.add("hit");
        setTimeout(() => state.view.score.classList.remove("hit"), 300);
      } else {
        missSound.currentTime = 0;
        missSound.play();
        state.view.score.classList.add("miss");
        setTimeout(() => state.view.score.classList.remove("miss"), 300);
      }
    });
  });
}

function countDown() {
  state.values.currentTime--;
  state.view.timeLeft.textContent = state.values.currentTime;
  if (state.values.currentTime <= 0) {
    clearInterval(state.actions.countDownTimerId);
    clearInterval(state.actions.timerId);
    alert("⏰ Fim de jogo! Seu score foi: " + state.values.result);
  }
}

function increaseSpeed() {
  if (state.values.gameVelocity > 400) {
    state.values.gameVelocity -= 50;
    clearInterval(state.actions.timerId);
    state.actions.timerId = setInterval(randomSquare, state.values.gameVelocity);
  }
}

function initialize() {
  addListenerHitBox();
  state.actions.timerId = setInterval(randomSquare, state.values.gameVelocity);
  state.actions.countDownTimerId = setInterval(countDown, 1000);
  setInterval(increaseSpeed, 5000);
}

document.getElementById("start-button").addEventListener("click", () => {
  state.view.bgMusic.volume = 0.3;
  state.view.bgMusic.play();
  initialize();
});

