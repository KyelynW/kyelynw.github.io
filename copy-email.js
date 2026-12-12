// Copies the email when any "Copy email" button is clicked.
// Used by index.html, about.html and contact.html.
const email = 'wongkyelyn.13@gmail.com';

document.querySelectorAll('.copy-email').forEach((button) => {
  // The message line that sits right after the button
  const status = button.nextElementSibling;

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email);      // put it on the clipboard
      button.textContent = 'Email copied ✓';
      status.textContent = '';

      // After 2 seconds (2000 milliseconds), reset the label
      setTimeout(() => { button.textContent = 'Copy email'; }, 2000);
    } catch (error) {
      // Only if copying is blocked: show the address so it can be copied by hand
      status.textContent = 'Copying failed. My email is ' + email;
    }
  });
});
