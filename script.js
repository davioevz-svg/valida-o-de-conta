 const form = document.getElementById('form');
const firstname = document.getElementById('firstname');
const lastname = document.getElementById('lastname');
const birthdate = document.getElementById('birthdate');
const email = document.getElementById('email');
const password = document.getElementById('password');
const passwordConfirmation = document.getElementById('password-confirmation');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (checkInputs()) {
        showLoading();
    }
});

function checkInputs() {
    let isValid = true;

    if (!validateField(firstname, firstname.value.trim() !== "")) isValid = false;
    if (!validateField(lastname, lastname.value.trim() !== "")) isValid = false;
    if (!validateField(birthdate, birthdate.value !== "")) isValid = false;
    if (!validateField(email, email.value.includes('@'))) isValid = false;
    if (!validateField(password, password.value.length >= 6)) isValid = false;
    
    const isMatch = (passwordConfirmation.value !== "" && passwordConfirmation.value === password.value);
    if (!validateField(passwordConfirmation, isMatch)) isValid = false;

    // Rádio Gênero
    const genders = document.getElementsByName('gender');
    let selected = false;
    genders.forEach(g => { if(g.checked) selected = true; });
    document.getElementById('gender-error').style.visibility = selected ? 'hidden' : 'visible';
    if (!selected) isValid = false;

    return isValid;
}

function validateField(input, condition) {
    const control = input.closest('.control');
    if (condition) {
        control.classList.remove('error');
        return true;
    } else {
        control.classList.add('error');
        return false;
    }
}

function togglePassword(inputId, icon) {
    const input = document.getElementById(inputId);
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.replace('fa-eye-slash', 'fa-eye');
    } else {
        input.type = 'password';
        icon.classList.replace('fa-eye', 'fa-eye-slash');
    }
}

function showLoading() {
    const overlay = document.getElementById('overlay');
    const loader = document.getElementById('loader');
    const success = document.getElementById('success-message');

    overlay.style.display = 'flex';
    loader.style.display = 'block';
    success.style.display = 'none';

    setTimeout(() => {
        loader.style.display = 'none';
        success.style.display = 'block';
    }, 2000);
}