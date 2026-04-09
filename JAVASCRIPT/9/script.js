(function () {
  'use strict';

  // Email validation using regular expression
  var emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  // Password validation rules
  var minLength = 8;
  var hasUpperCase = /[A-Z]/.test.bind(/[A-Z]/);
  var hasLowerCase = /[a-z]/.test.bind(/[a-z]/);
  var hasDigit = /[0-9]/.test.bind(/[0-9]/);
  var hasSpecial = /[!@#$%^&*(),.?":{}|<>_\-+=[\]\\\/;'`~]/.test.bind(/[!@#$%^&*(),.?":{}|<>_\-+=[\]\\\/;'`~]/);

  var form = document.getElementById('signupForm');
  var emailInput = document.getElementById('email');
  var passwordInput = document.getElementById('password');
  var confirmPasswordInput = document.getElementById('confirmPassword');
  var emailErrorEl = document.getElementById('emailError');
  var passwordErrorEl = document.getElementById('passwordError');
  var confirmPasswordErrorEl = document.getElementById('confirmPasswordError');
  var formMessageEl = document.getElementById('formMessage');

  function setError(element, errorBox, message) {
    element.classList.add('error');
    element.classList.remove('valid');
    errorBox.innerHTML = message;
  }

  function setValid(element, errorBox) {
    element.classList.remove('error');
    element.classList.add('valid');
    errorBox.innerHTML = '';
  }

  function validateEmail() {
    var value = emailInput.value.trim();
    if (value === '') {
      setError(emailInput, emailErrorEl, 'Email is required.');
      return false;
    }
    if (!emailRegex.test(value)) {
      setError(emailInput, emailErrorEl, 'Please enter a valid email address (e.g. user@example.com).');
      return false;
    }
    setValid(emailInput, emailErrorEl);
    return true;
  }

  function validatePassword() {
    var value = passwordInput.value;
    var errors = [];

    if (value.length === 0) {
      setError(passwordInput, passwordErrorEl, 'Password is required.');
      return false;
    }
    if (value.length < minLength) {
      errors.push('At least ' + minLength + ' characters');
    }
    if (!hasUpperCase(value)) {
      errors.push('one uppercase letter');
    }
    if (!hasLowerCase(value)) {
      errors.push('one lowercase letter');
    }
    if (!hasDigit(value)) {
      errors.push('one digit');
    }
    if (!hasSpecial(value)) {
      errors.push('one special character (!@#$%^&* etc.)');
    }

    if (errors.length > 0) {
      setError(passwordInput, passwordErrorEl, 'Password must have: ' + errors.join(', ') + '.');
      return false;
    }

    setValid(passwordInput, passwordErrorEl);
    return true;
  }

  function validateConfirmPassword() {
    var pass = passwordInput.value;
    var confirm = confirmPasswordInput.value;

    if (confirm === '') {
      setError(confirmPasswordInput, confirmPasswordErrorEl, 'Please confirm your password.');
      return false;
    }
    if (pass !== confirm) {
      setError(confirmPasswordInput, confirmPasswordErrorEl, 'Passwords do not match.');
      return false;
    }

    setValid(confirmPasswordInput, confirmPasswordErrorEl);
    return true;
  }

  function showFormMessage(type, text) {
    formMessageEl.className = 'form-message ' + type;
    formMessageEl.innerHTML = text;
  }

  function clearFormMessage() {
    formMessageEl.className = 'form-message';
    formMessageEl.innerHTML = '';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearFormMessage();

    var emailOk = validateEmail();
    var passwordOk = validatePassword();
    var confirmOk = validateConfirmPassword();

    if (emailOk && passwordOk && confirmOk) {
      showFormMessage('success', 'Account created successfully! (This is a demo.)');
      form.reset();
      emailInput.classList.remove('valid', 'error');
      passwordInput.classList.remove('valid', 'error');
      confirmPasswordInput.classList.remove('valid', 'error');
      emailErrorEl.innerHTML = '';
      passwordErrorEl.innerHTML = '';
      confirmPasswordErrorEl.innerHTML = '';
    } else {
      showFormMessage('error', 'Please fix the errors above and try again.');
    }
  });

  emailInput.addEventListener('blur', validateEmail);
  passwordInput.addEventListener('blur', validatePassword);
  confirmPasswordInput.addEventListener('blur', validateConfirmPassword);
})();
