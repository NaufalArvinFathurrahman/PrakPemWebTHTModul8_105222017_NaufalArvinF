const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');

const inputName = document.getElementById('inputName');
const inputEmail = document.getElementById('inputEmail');
const inputMessage = document.getElementById('inputMessage');

const errorName = document.getElementById('errorName');
const errorEmail = document.getElementById('errorEmail');
const errorMessage = document.getElementById('errorMessage');

function showError(inputElement, errorElement, message) {
    inputElement.classList.add('input-error');
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

function clearError(inputElement, errorElement) {
    inputElement.classList.remove('input-error');
    errorElement.textContent = '';
    errorElement.style.display = 'none';
}

contactForm.addEventListener('submit', function(event) {
    event.preventDefault();

    let isValid = true;
    
    successMessage.style.display = 'none';

    if (inputName.value.trim() === '') {
        showError(inputName, errorName, 'Nama tidak boleh kosong!');
        isValid = false;
    } else {
        clearError(inputName, errorName);
    }

    if (inputEmail.value.trim() === '') {
        showError(inputEmail, errorEmail, 'Email tidak boleh kosong!');
        isValid = false;
    } else {
        if (!inputEmail.value.includes('@') || !inputEmail.value.includes('.')) {
            showError(inputEmail, errorEmail, 'Format email tidak valid!');
            isValid = false;
        } else {
            clearError(inputEmail, errorEmail);
        }
    }

    if (inputMessage.value.trim() === '') {
        showError(inputMessage, errorMessage, 'Pesan tidak boleh kosong!');
        isValid = false;
    } else {
        clearError(inputMessage, errorMessage);
    }

    if (isValid) {
        successMessage.textContent = "Pesan berhasil dikirim!";
        successMessage.style.display = 'block';

        contactForm.reset();

        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 5000);
    }
});