let passwordInput = document.getElementById('password');
let strengthText = document.getElementById('strength');

passwordInput.addEventListener('input', function() {
    let password = passwordInput.value;
    if (password.length < 6) {
        strengthText.textContent = 'Weak';
        strengthText.style.color = 'red';
    } else if (password.length < 10) {
        strengthText.textContent = 'Medium';
        strengthText.style.color = 'brown';
    } else {
        strengthText.textContent = 'Strong';
        strengthText.style.color = 'blue';
    }
    
});
