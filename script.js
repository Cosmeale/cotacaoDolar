//conectar com api do dolar simular um no sql


fetch('https://economia.awesomeapi.com.br/last/USD-BRL').then(resposta => {
    return resposta.json()}).then(economia=>{console.log(economia)
        document.getElementById("valorDolar").innerHTML = "R$ " + economia.USDBRL.bid
        document.getElementById("ValorMaximo").innerHTML = "R$ " + economia.USDBRL.high
        document.getElementById("ValorBaixo").innerHTML = "R$ " + economia.USDBRL.low;
      })

 function exibirData() {
    const hoje = new Date();
    const dia = hoje.getDate();
    const mes = hoje.toLocaleString('default', { month: 'long' });
    const ano = hoje.getFullYear();
    const dataFormatada = `${dia} de ${mes} de ${ano}`;

    document.getElementById("data-element").textContent = dataFormatada;
  }

  exibirData();