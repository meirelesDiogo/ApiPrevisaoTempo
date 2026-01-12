

const chave ="aafbaffb8783a88d339dcf176bdbdd07" //armazena minha chave da api



function callApi(){
    let input = document.getElementById('inp').value

    

    buscaCidade(input) //Levando informação do input pra outra funcao
}

async function buscaCidade(input){     // cria a funçao assincrona
    const dados = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=${chave}&lang=pt_br&units=metric`).then(resposta => resposta.json())
// o await e usado pra esperar resposta do servidor da api, e o fetch é pra acessar o servidor


dadosNaTela(dados)
    
}

function dadosNaTela(dados){
    
    document.getElementById("h2").innerHTML="Tempo Em " + dados.name  //coloca o nome da cidade 
    document.getElementById("temperatura").innerHTML= Math.floor(dados.main.temp)  + "°C" // coloca a temperatura 
    document.getElementById("condicao").innerHTML=dados.weather[0].description // coloca descriçao da cidade (nublado, chuveno, sla)
    document.querySelector(".umidade").innerHTML = "Umidade: " + dados.main.humidity +"%"  // coloca a umidade do lugar 
    document.querySelector(".img-previsao").src = `https://openweathermap.org/img/wn/${dados.weather[0].icon}.png`


document.getElementById("inp").value=""


}