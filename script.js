const animalState = {
  cat: false,
  dog: false,
  cow: false,
};

let animalsOnScreen = 0;

const revealButtons = document.querySelectorAll("[data-animal]");
const hideButtons = document.querySelectorAll("[data-hide]");
const counter = document.getElementById("counter");
const resetButton = document.getElementById("reset-zoo");

function updateCounter() {
  counter.textContent = `Animals on Screen: ${animalsOnScreen}`;
}

function setAnimalVisibility(animal, isVisible) {
  const card = document.querySelector(`[data-animal="${animal}"]`).closest("[data-animal-card]");
  const revealButton = card.querySelector("[data-animal]");
  const panel = card.querySelector("[data-panel]");

  if (animalState[animal] === isVisible) return;

  animalState[animal] = isVisible;
  animalsOnScreen += isVisible ? 1 : -1;

  revealButton.classList.toggle("active", isVisible);
  panel.hidden = !isVisible;

  updateCounter();
}

function resetZoo() {
  Object.keys(animalState).forEach((animal) => {
    animalState[animal] = false;
  });

  animalsOnScreen = 0;

  revealButtons.forEach((button) => {
    button.classList.remove("active");
    button.closest("[data-animal-card]").querySelector("[data-panel]").hidden = true;
  });

  updateCounter();
}

revealButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const animal = this.dataset.animal;
    setAnimalVisibility(animal, true);
  });
});

hideButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const animal = this.dataset.hide;
    setAnimalVisibility(animal, false);
  });
});

resetButton.addEventListener("click", resetZoo);

updateCounter();