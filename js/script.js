document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contact-form');
    const EMAIL_DESTINATAIRE = "Philtech.organisation@gmail.com"; // Votre email
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let nom = document.getElementById("nom").value;
            let email = document.getElementById("email").value;
            let message = document.getElementById("message").value;
            
            if (!nom || !email || !message) {
                alert("Veuillez remplir tous les champs");
                return;
            }
            
            let sujet = `Message de ${nom} - Philtech`;
            let corps = `Nom : ${nom}%0A`;
            corps += `Email : ${email}%0A`;
            corps += `Message : ${message}%0A%0A`;
            corps += `---%0A`;
            corps += `Envoyé depuis le formulaire de contact Philtech`;
            
            let url = `mailto:${EMAIL_DESTINATAIRE}?subject=${sujet}&body=${corps}`;
            
            window.location.href = url;
            
            form.reset();
        });
    }
});