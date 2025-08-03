document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    menuToggle.addEventListener('click', function() {
        if (navMenu.style.display === 'block') {
            navMenu.style.display = 'none';
        } else {
            navMenu.style.display = 'block';
        }
    });
});
document.getElementById('contactForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formMessage = document.getElementById('form-message');
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Simulace odeslání (v reálném projektu by se poslalo na server)
    formMessage.style.display = 'block';
    formMessage.className = 'form-message success';
    formMessage.innerHTML = `Děkujeme ${name}! Vaše zpráva byla odeslána. Odpovíme vám co nejdříve na ${email}.`;
    
    // Vyčištění formuláře
    this.reset();
    
    // Skrytí zprávy po 5 sekundách
    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 5000);
});
