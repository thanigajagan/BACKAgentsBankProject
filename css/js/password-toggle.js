document.addEventListener("DOMContentLoaded", function() {
    const containers = document.querySelectorAll('.password-container');

    containers.forEach(function(container) {
        const passwordInput = container.querySelector('.password-field');
        const toggle = container.querySelector('.toggle-password');

        if(passwordInput && toggle) {
            toggle.addEventListener('click', function() {
                const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
                passwordInput.setAttribute('type', type);
                this.textContent = type === 'password' ? '👁️' : '🙈';
            });
        }
    });
});
