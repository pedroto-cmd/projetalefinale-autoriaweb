let primeiraVisita = true;

if (primeiraVisita) {
    setTimeout(function() {
        alert("Bem-vindo à Aspectrum Control!");
        primeiraVisita = false;
    }, 1000);
}

const formulario = document.getElementById("form_inscricao");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const inpemail = document.getElementById("email_inscricao")
    const emailsalvo = inpemail.value.trim()

    alert("Inscrição realizada!");

    window.open("../html/cadastro.html");

    sessionStorage.setItem("email_inscricao", emailsalvo);

});