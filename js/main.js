const redLight = document.querySelector('.red');
const yellowLight = document.querySelector('.yellow');
const greenLight = document.querySelector('.green');
const nextBtn = document.getElementById('nextBtn');

const colors = ['red', 'green', 'yellow'];
let currentIndex = 0;

function updateLight() {
  redLight.classList.remove('active-red');
  yellowLight.classList.remove('active-yellow');
  greenLight.classList.remove('active-green');

  const currentColor = colors[currentIndex];
  if (currentColor === 'red') redLight.classList.add('active-red');
  if (currentColor === 'yellow') yellowLight.classList.add('active-yellow');
  if (currentColor === 'green') greenLight.classList.add('active-green');
}

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % colors.length;
  updateLight();
});

setInterval(() => {
  currentIndex = (currentIndex + 1) % colors.length;
  updateLight();
}, 3000);

updateLight();
