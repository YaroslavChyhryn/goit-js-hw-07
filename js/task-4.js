const form = document.querySelector('.login-form');

form.addEventListener('submit', e => {
  e.preventDefault();

  const { email, password } = form.elements;

  if (!email.value.trim() || !password.value.trim()) {
    alert('All form fields must be filled in');
    return;
  }

  console.log({ email: email.value.trim(), password: password.value.trim() });
  form.reset();
});
