console.log("JavaScript na página!");

//  Quantos casos existem
const total = 6;

// Guardam a janela e o cartão abertos (null = nenhum)
let janelaAberta = null;
let cartaoAberto = null;

// 3) Fecha a janela aberta e tira o destaque do cartão
function fechar() {
    if (janelaAberta !== null) {
        janelaAberta.classList.remove("aberto");
        cartaoAberto.classList.remove("aberto");
        janelaAberta = null;
        cartaoAberto = null;
        console.log("Janela fechou");
    }

    else {
        console.log("Nenhuma janela estava aberta.");
    }

    document.body.style.overflow = "";
}

// Abre a janela do caso número "numero"
function abrir(numero) {
    fechar();   // (fecha qualquer outra janela antes de abrir)

    janelaAberta = document.getElementById("janela" + numero);
    cartaoAberto = document.getElementById("cartao" + numero);

    janelaAberta.classList.add("aberto");       // mostra a janela
    cartaoAberto.classList.add("aberto");
    document.body.style.overflow = "hidden";    // trava a rolagem do fundo
}

// Liga cada botão "VER DETALHE" (botao1 ... botao6) à sua janela
for (let i = 1; i <= total; i++) {
    document.getElementById("botao" + i).addEventListener("click", function () {
        abrir(i);
    });
}

// Botão FECHAR de todas as janelas
const botoesFechar = document.querySelectorAll(".voltar");

console.log("Quantidade de botões FECHAR encontrados:", botoesFechar.length);

botoesFechar.forEach(function (botao) {
    botao.addEventListener("click", function () {

        console.log("Botão FECHAR clicado.");
        fechar();
    });
});

// Clicar no fundo (fora da janela) para fechar a janela
const fundos = document.querySelectorAll(".fundo");
fundos.forEach(function (fundo) {
    fundo.addEventListener("click", function (evento) {
        if (evento.target === fundo) {          // fecha se clicou no fundo
            console.log("Clique detectado no fundo.");
            fechar();
        }
    });
});

