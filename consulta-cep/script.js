const botao = document.getElementById("buscar");

botao.addEventListener("click", () => {
    // Pega o CEP digitado
    const cep = document.getElementById("cep").value;

    // Faz a consulta na API ViaCEP
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(resp => resp.json())
        .then(dados => {

            // Verifica se o CEP foi encontrado
            if (dados.erro) {
                document.getElementById("resultado").innerHTML =
                    "<p>CEP inválido ou não localizado!</p>";
            } else {
                // Mostra os dados do endereço
                document.getElementById("resultado").innerHTML = `
                    <h2>Endereço encontrado</h2>
                    <p><strong>Logradouro:</strong> ${dados.logradouro}</p>
                    <p><strong>Bairro:</strong> ${dados.bairro}</p>
                    <p><strong>Cidade:</strong> ${dados.localidade}</p>
                    <p><strong>UF:</strong> ${dados.uf}</p>
                `;
            }
        })
        .catch(() => {
            document.getElementById("resultado").innerHTML =
                "<p>Não foi possível realizar a consulta.</p>";
        });
});