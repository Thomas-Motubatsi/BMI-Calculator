const form = document.getElementById('bmi-form');
const resultSection = document.getElementById('result');
const bmiValue = document.getElementById('bmi-value');
const bmiCategory = document.getElementById('bmi-category');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const weight = Number(document.getElementById('weight').value);
  const heightCm = Number(document.getElementById('height').value);

  if (!weight || !heightCm) {
    showResult('Please enter valid weight and height.');
    return;
  }

  const heightM = heightCm / 100;
  const bmi = weight / (heightM * heightM);
  const bmiRounded = bmi.toFixed(1);
  const category = getBmiCategory(bmi);

  bmiValue.textContent = bmiRounded;
  bmiCategory.textContent = category;
  resultSection.classList.remove('hidden');
});

function getBmiCategory(bmi) {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal weight';
  if (bmi < 30) return 'Overweight';
  return 'Obesity';
}

function showResult(message) {
  bmiValue.textContent = '—';
  bmiCategory.textContent = message;
  resultSection.classList.remove('hidden');
}
