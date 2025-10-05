const dropdown = document.getElementById('dropdown');
const dropdownResult = document.getElementById('dropdown-result');

dropdown.addEventListener('change', () => {
    dropdownResult.textContent = `You selected: ${dropdown.value}`;
    dropdownResult.classList.add('show');
});

const modal = document.getElementById('myModal');
const openModalBtn = document.getElementById('openModal');
const closeModalBtn = document.getElementById('closeModal');

openModalBtn.addEventListener('click', () => {
    modal.style.display = 'block';
    modal.classList.add('show');
});

closeModalBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    modal.classList.remove('show');
});

window.addEventListener('click', (e) => {
    if (e.target == modal) {
        modal.style.display = 'none';
        modal.classList.remove('show');
    }
});

const form = document.getElementById('myForm');
const formResult = document.getElementById('form-result');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    if (name === '' || email === '') {
        formResult.textContent = 'Please fill in all fields';
        formResult.style.color = 'red';
    } else {
        formResult.textContent = `Hello ${name}, your email ${email} has been submitted!`;
        formResult.style.color = 'green';
        form.reset();
    }
    formResult.classList.add('show');
});
