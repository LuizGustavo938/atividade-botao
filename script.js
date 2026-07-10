// Botões de avançar
const botoesProximo = document.querySelectorAll(".btn-proximo");

botoesProximo.forEach(botao => {
    botao.addEventListener("click", function () {
        document.querySelector(".ativo").classList.remove("ativo");

        const proximo = this.getAttribute("data-proximo");
        document.getElementById("passo-" + proximo).classList.add("ativo");
    });
});

// Botões de voltar
const botoesVoltar = document.querySelectorAll(".btn-voltar");

botoesVoltar.forEach(botao => {
    botao.addEventListener("click", function () {
        document.querySelector(".ativo").classList.remove("ativo");

        const voltar = this.getAttribute("data-voltar");
        document.getElementById("passo-" + voltar).classList.add("ativo");
    });
});