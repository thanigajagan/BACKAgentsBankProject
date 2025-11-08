document.addEventListener("DOMContentLoaded", () => {
  // Login Page Validation
  const loginForm = document.getElementById("loginForm");
  const proceedBtn = document.getElementById("proceedBtn");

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

  if (loginForm) {
    const email = document.getElementById("email");
    const password = document.getElementById("password");

    const checkValid = () => {
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value);
      const passValid = password.value.length >= 6;
      if (emailValid && passValid) {
        proceedBtn.classList.add("btn-success");
      } else {
        proceedBtn.classList.remove("btn-success");
      }
    };

    email.addEventListener("input", checkValid);
    password.addEventListener("input", checkValid);

    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value);
      const passValid = password.value.length >= 6;

      if (emailValid && passValid) {
        alert("✅ Login Successful!");
        window.location.href = "index.html";
      } else {
        alert("⚠️ Please enter valid credentials before proceeding!");
      }
    });
  }

  // Common button effect for all "Proceed" buttons across the site
  document.querySelectorAll(".btn-proceed").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.add("btn-success");
      setTimeout(() => {
        btn.classList.remove("btn-success");
      }, 2000);
    });
  });
});
