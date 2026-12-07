let primeiraVisita = true;

if (primeiraVisita) {
    setTimeout(function() {
        alert("Bem-vindo à Aspectrum Control!");
        primeiraVisita = false;
    }, 1000);
}

const formulario = document.getElementById("form_inscricao");

localStorage.setItem("form_inscricao", formulario);

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Inscrição realizada!");

    formulario.reset();

    window.open("../html/cadastro.html");
});