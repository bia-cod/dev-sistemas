const botao = document.getElementById("buscar");

botao.addEventListener("click", () => {
    const cidade = document.getElementById("cidade");

    // Pega o nome da cidade selecionada
    const nomeCidade = cidade.options[cidade.selectedIndex].text;

    // Pega latitude e longitude do value
    const coordenadas = cidade.value.split(",");

    const lat = coordenadas[0];
    const lon = coordenadas[1];

    // URL da API
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

    fetch(url)
        .then(resposta => resposta.json())
        .then(data => {
            // Pega a temperatura
            const temperatura = data.current_weather.temperature;

            // Define o ícone e a cor de fundo
            let icone;
            let corFundo;

            if (temperatura < 15) {
                icone = "❄️";
                corFundo = "#3498db";
            } 
            else if (temperatura < 25) {
                icone = "☁️";
                corFundo = "#7f8c8d";
            } 
            else {
                icone = "☀️";
                corFundo = "#e67e22";
            }

            // Muda a cor de fundo conforme a temperatura
            document.body.style.background = corFundo;

            // Exibe o resultado
            document.getElementById("resultado").innerHTML = `
                <h2>${nomeCidade}</h2>
                <h3>${temperatura} °C</h3>
                <p style="font-size: 60px;">${icone}</p>
            `;
        })
        .catch(() => {
            document.getElementById("resultado").innerHTML = `
                <p>Não foi possível consultar os dados do clima.</p>
            `;
        });
});