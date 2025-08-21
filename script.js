//conectar com api do dolar simular um no sql


fetch('https://economia.awesomeapi.com.br/last/USD-BRL').then(resposta => {
    return resposta.json()}).then(economia=>{console.log(economia)
        document.getElementById("valorDolar").innerHTML = "R$ " + economia.USDBRL.bid;})

