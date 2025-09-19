document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('.needs-validation');
  const password = document.getElementById('password');
  const confirmPassword = document.getElementById('confirmPassword');
  const email = document.getElementById('email');
  const fullName = document.getElementById('fullName');

  // 🔹 Real-time Password Match Check
  confirmPassword.addEventListener('input', function () {
    if (password.value !== confirmPassword.value) {
      confirmPassword.setCustomValidity('Passwords do not match');
    } else {
      confirmPassword.setCustomValidity('');
    }
  });

  // 🔹 Real-time Email Validation
  email.addEventListener('input', function () {
    if (email.validity.typeMismatch) {
      email.setCustomValidity('Please enter a valid email address');
    } else {
      email.setCustomValidity('');
    }
  });

  // 🔹 Real-time Full Name Validation
  fullName.addEventListener('input', function () {
    if (fullName.value.trim().length < 3) {
      fullName.setCustomValidity('Full Name must be at least 3 characters');
    } else {
      fullName.setCustomValidity('');
    }
  });

  // 🔹 Form Submit Validation
  form.addEventListener('submit', function (event) {
    // Recheck password match before submission
    if (password.value !== confirmPassword.value) {
      confirmPassword.setCustomValidity('Passwords do not match');
    } else {
      confirmPassword.setCustomValidity('');
    }

    if (!form.checkValidity()) {
      event.preventDefault();
      event.stopPropagation();
    }

    form.classList.add('was-validated');
  }, false);
});
