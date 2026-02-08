
    document.getElementById('signupToggle')?.addEventListener('click', function () {
      var input = document.getElementById('signupPassword');
      if (!input) return;
      if (input.type === 'password') {
        input.type = 'text';
        this.textContent = 'Hide';
      } else {
        input.type = 'password';
        this.textContent = 'Show';
      }
    });
    (function () {
      var form = document.getElementById('signupForm');
      var emailInput = document.getElementById('signupEmail');
      var passInput = document.getElementById('signupPassword');
      var rememberInput = document.getElementById('signupRemember');
      function isValidEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
      function getUsers() {
        try { return JSON.parse(localStorage.getItem('users') || '[]'); } catch (e) { return []; }
      }
      function saveUsers(users) { localStorage.setItem('users', JSON.stringify(users)); }
      form?.addEventListener('submit', function (e) {
        e.preventDefault();
        var email = (emailInput.value || '').trim();
        var password = passInput.value || '';
        var valid = true;
        if (!isValidEmail(email)) { emailInput.classList.add('is-invalid'); valid = false; } else { emailInput.classList.remove('is-invalid'); }
        if (password.length < 6) { passInput.classList.add('is-invalid'); valid = false; } else { passInput.classList.remove('is-invalid'); }
        if (!valid) return;
        var users = getUsers();
        var exists = users.some(function (u) { return u.email === email; });
        if (exists) {
          emailInput.classList.add('is-invalid');
          emailInput.nextElementSibling.textContent = 'Email already registered';
          return;
        }
        users.push({ email: email, password: password });
        saveUsers(users);
        if (rememberInput.checked) localStorage.setItem('rememberedEmail', email);

        window.location.href = 'sign-in.html';
      });
    })();
