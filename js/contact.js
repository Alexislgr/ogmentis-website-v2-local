function sendMail(emailjs) {
    var typeEntreprise = document.getElementById("Type-entreprise").value;
    var entreprise = document.getElementById("Entreprise").value;
    var fonction = document.getElementById("Fonction").value;
    var name = document.getElementById("Name").value;
    var surname = document.getElementById("Surname").value;
    var email = document.getElementById("Email").value;
    var phone = document.getElementById("Phone").value;
    var message = document.getElementById("Message").value;

    // Clear previous messages
    document.getElementById("successMessage").style.display = "none";
    document.getElementById("errorMessage").style.display = "none";
    document.getElementById("loadingMessage").style.display = "none";

    // Validate fields
    if (!entreprise || !typeEntreprise || !fonction || !name || !surname || !email || !phone || !message) {
        document.getElementById("errorMessage").innerText = "Tous les champs doivent être remplis.";
        document.getElementById("errorMessage").style.display = "block";
        return;
    }
    if (!validateEmail(email)) {
        document.getElementById("errorMessage").innerText = "Veuillez entrer une adresse e-mail valide.";
        document.getElementById("errorMessage").style.display = "block";
        return;
    }
    var params = {
        TypeEntreprise: typeEntreprise,
        Entreprise: entreprise,
        Fonction: fonction,
        Name: name,
        Surname: surname,
        Email: email,
        Phone: phone,
        Message: message,
    };
    const serviceId = "service_d8gxiux";
    const templateId = "template_nmlu7xj";
    // Show loading message
    document.getElementById("loadingMessage").style.display = "block";
    emailjs.send(serviceId, templateId, params)
        .then(res => {
            document.getElementById("errorMessage").style.display = "none";
            document.getElementById("loadingMessage").style.display = "none";
            document.getElementById("successMessage").style.display = "block";
            document.getElementById("wf-form-Contact-Form").reset();
        })
        .catch(err => {
            console.log(err)
            document.getElementById("loadingMessage").style.display = "none";
            document.getElementById("errorMessage").style.display = "block";
        });
}

function validateEmail(email) {
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}
