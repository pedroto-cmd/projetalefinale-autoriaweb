const email = sessionStorage.getItem("email_inscricao");

window.onload = function(){
    document.getElementById("inpemail").value = email
}

const formu2 = document.getElementById("formulario2");

formu2.addEventListener("submit", function(event) {
    event.preventDefault();
    console.log("Cadastro concluído");
    alert("Cadastro concluído");

    setTimeout(function(){
        window.close();
    }, 3000);

    formu2.reset();

})