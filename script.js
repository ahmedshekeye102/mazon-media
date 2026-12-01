const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
document.getElementById('year').textContent = new Date().getFullYear();

// Marka aad hesho WhatsApp Business, lambarkaaga ku dar website-ka
// adigoo samaynaya badhan xiriir ah oo leh https://wa.me/252XXXXXXXXX
