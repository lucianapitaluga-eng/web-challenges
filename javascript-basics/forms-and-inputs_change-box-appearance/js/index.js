console.clear();

const inputColor = document.querySelector('[data-js="input-color"]');
const box = document.querySelector('[data-js="box"]');

inputColor.addEventListener("input", () => {
  const color = inputColor.value;
  box.style.backgroundColor = `hsl(${inputColor.value}, 100%, 50%)`;
});

const inputRadius = document.querySelector('[data-js="input-radius"]');
const inputRotation = document.querySelector('[data-js="input-rotation"]');
