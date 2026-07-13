document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('lead-form');
  const message = document.getElementById('form-message');

  if (form && message) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      // Extract values
      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const phone = document.getElementById('form-phone').value.trim();
      const selectedGuide = document.querySelector('input[name="selected-guide"]:checked').value;

      // Construct WhatsApp pre-filled text
      const baseText = `Hi Manisha, I am interested in getting the "${selectedGuide}". Here are my details:\n\n• Name: ${name}\n• Email: ${email}\n• WhatsApp: ${phone}`;
      const encodedText = encodeURIComponent(baseText);
      const whatsappUrl = `https://wa.me/918910554624?text=${encodedText}`;

      // Update feedback message
      message.style.color = 'var(--primary)';
      message.textContent = 'Redirecting to WhatsApp to fetch your guide...';

      // Redirect user to WhatsApp in a new tab
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
        message.textContent = 'Opening chat! If it didn\'t open automatically, please click the button below to join.';
        form.reset();
      }, 800);
    });
  }
});
