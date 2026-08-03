document.querySelector("button").addEventListener("click", function () {
    const nome = document.querySelectorAll("input")[0].value;
    const telefone = document.querySelectorAll("input")[1].value;
    const indicou = document.querySelectorAll("input")[2].value;

    alert(
        "Indicação enviada!\n\n" +
        "Nome: " + nome +
        "\nTelefone: " + telefone +
        "\nQuem indicou: " + indicou
    );
});
