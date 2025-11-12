const boxes = document.querySelectorAll('.expandable-box');
const radios = document.querySelectorAll('input[type="radio"]');
const totalDisplay = document.getElementById('total-price');

boxes.forEach((box, index) => {
  box.addEventListener('click', () => {
    boxes.forEach(b => b.classList.remove('active'));
    radios.forEach(r => (r.checked = false));

    box.classList.add('active');
    radios[index].checked = true;

    const price = box.dataset.price;
    totalDisplay.textContent = `$${parseFloat(price).toFixed(2)} USD`;
  });
});
