const container = document.getElementById("container")

fetch(`https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL`)
.then(res => res.json())
.then((data) =>{
    console.log(data);
        Object.values(data).forEach((currency) => {
      console.log(`${currency.name}: R$ ${currency.bid}`);

      const card = document.createElement("div")
      card.className = "box"
      card.innerHTML = `
      <p>Moeda: ${currency.name}</p>
      <p>Cotação: ${currency.bid}</p>
      `

      container.appendChild(card)
    });
  })
  .catch((error) => console.error("Request failed:", error));

