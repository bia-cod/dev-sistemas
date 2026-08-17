const caixas = document.querySelectorAll(".caixa");

const cores = [
    { nome: "Amarela", valor: "yellow" },
    { nome: "Roxa", valor: "purple" },
    { nome: "Laranja", valor: "orange" },
    { nome: "Rosa", valor: "pink" }
];

caixas.forEach(function(caixa) {
    caixa.addEventListener("dblclick", function() {

        // Mostra no console o elemento que foi clicado
        console.log(this);

        // Escolhe uma cor aleatória
        const cor = cores[Math.floor(Math.random() * cores.length)];

        // Muda a cor da caixa
        this.style.backgroundColor = cor.valor;

        // Exibe o nome da nova cor
        alert("A cor da caixa mudou para " + cor.nome + "!");
    });
});