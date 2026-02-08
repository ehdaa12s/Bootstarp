
    document.getElementById('signinToggle')?.addEventListener('click', function () {
      var input = document.getElementById('signinPassword');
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
      var form = document.getElementById('signinForm');
      var emailInput = document.getElementById('signinEmail');
      var passInput = document.getElementById('signinPassword');
      var keepInput = document.getElementById('keepLoggedIn');
      var alertBox = document.getElementById('signinAlert');
      function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
      function isPhone(v) { return /^\+?\d{8,}$/.test(v); }
      function getUsers() {
        try { return JSON.parse(localStorage.getItem('users') || '[]'); } catch (e) { return []; }
      }
      form?.addEventListener('submit', function (e) {
        e.preventDefault();
        var identifier = (emailInput.value || '').trim();
        var password = passInput.value || '';
        var valid = true;
        if (!(isEmail(identifier) || isPhone(identifier))) { emailInput.classList.add('is-invalid'); valid = false; } else { emailInput.classList.remove('is-invalid'); }
        if (!password) { passInput.classList.add('is-invalid'); valid = false; } else { passInput.classList.remove('is-invalid'); }
        if (!valid) return;
        var users = getUsers();
        var user = users.find(function (u) { return u.email === identifier; });
        if (!user || user.password !== password) {
          alertBox.textContent = 'Invalid credentials';
          alertBox.classList.remove('d-none');
          return;
        }
        alertBox.classList.add('d-none');
        if (keepInput.checked) {
          localStorage.setItem('sessionUser', identifier);
        } else {
          sessionStorage.setItem('sessionUser', identifier);
        }
        window.location.href = 'home.html';
      });
      var remembered = localStorage.getItem('rememberedEmail');
      if (remembered) emailInput.value = remembered;
    })();
