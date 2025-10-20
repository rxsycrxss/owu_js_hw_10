document.getElementById('checkButton').addEventListener('click', function() {
    const age = Number(document.getElementById('ageInput').value);
    const result = document.getElementById('result');

    if (!age) {
        result.textContent = 'Будь ласка, введіть свій вік.';
        result.style.color = 'orange';
        return;
    }

    if (age < 18) {
        result.textContent = 'Вам менше 18 років.';
        result.style.color = 'red';
    } else {
        result.textContent = 'Вам 18 або більше років.';
        result.style.color = 'green';
    }
});
