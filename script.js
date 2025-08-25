'use strict';
const score0El = document.querySelector('#score--0');
const score1El = document.querySelector('#score--1');
const dice = document.querySelector('.dice');
const btnReroll = document.querySelector('.btn--roll');
const playerName0 = document.querySelector('.player--0');
const playerName1 = document.querySelector('.player--1');
const btnHold = document.querySelector('.btn--hold');
const btnNew = document.querySelector('.btn--new');

dice.classList.add('hidden');
score0El.textContent = 0;
score1El.textContent = 0;
let activePlayer = 0;
let currentScore = 0;
let score = [0, 0];
let playing = true;

const swithPlayer = function () {
  currentScore = 0;
  document.getElementById(`current--${activePlayer}`).textContent =
    currentScore;

  activePlayer = activePlayer === 0 ? 1 : 0;
  playerName0.classList.toggle('player--active');
  playerName1.classList.toggle('player--active');
};

btnReroll.addEventListener('click', function () {
  if (playing) {
    dice.classList.remove('hidden');
    let randomNumber = Math.floor(Math.random() * 6) + 1;
    dice.classList.add('shake');
    setTimeout(() => {
      dice.src = 'dice-' + randomNumber + '.png';
      dice.classList.remove('shake');
    }, 400);

    if (randomNumber === 1) {
      swithPlayer();
    } else {
      currentScore += randomNumber;
      document.querySelector(`#current--${activePlayer}`).textContent =
        currentScore;
    }
  }
});

btnHold.addEventListener('click', function () {
  if (playing) {
    score[activePlayer] += currentScore;
    document.getElementById(`score--${activePlayer}`).textContent =
      score[activePlayer];

    if (score[activePlayer] >= 100) {
      playing = false;
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove('player--active');
      dice.classList.add('hidden');
    } else {
      swithPlayer();
    }
  }
});

btnNew.addEventListener('click', function () {
  document
    .querySelector(`.player--${activePlayer}`)
    .classList.remove('player--winner');
  document
    .querySelector(`.player--${activePlayer}`)
    .classList.add('player--active');
  currentScore = 0;
  score = [0, 0];
  playing = true;
  document.querySelectorAll('.score').forEach(el => {
    el.textContent = 0;
  });
  document.querySelectorAll('.current-score').forEach(el => {
    el.textContent = 0;
  });
  dice.classList.add('hidden');
});
