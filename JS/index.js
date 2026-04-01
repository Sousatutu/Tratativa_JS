
function mudarCor() {
    const elemento = document.getElementById("elementoMudarCor");
    elemento.style.backgroundColor = "blue";
}


function exibirMensagem() {
    const nome = document.getElementById("nome").value;
    const mensagem = `Bem-vindo(a),${nome}!`;
    document.getElementById("texto").value = mensagem;
    document.getElementById("mensagemBoasVindas"); textContent.mensagem;
}


//ContarCliques
let contador = 0;
function contarCliques() {
    contador++;
    document.getElementById("contadorCliques").textContent = contador;
}


//calculadora
function soma(){
    const x =parseFloat(document.getElementById("x").value);
    const y =parseFloat(document.getElementById("y").value);
    const resultado = x+y;
    document.getElementById("resultado").innerText = resultado;
}

function subtracao(){
    const x =parseFloat(document.getElementById("x").value);
    const y =parseFloat(document.getElementById("y").value);
    const resultado = x-y;
    document.getElementById("resultado").innerText = resultado;
}
function divisao(){
    const x =parseFloat(document.getElementById("x").value);
    const y =parseFloat(document.getElementById("y").value);
    const resultado = x/y;
    document.getElementById("resultado").innerText = resultado;
}
function multiplicacao(){
    const x =parseFloat(document.getElementById("x").value);
    const y =parseFloat(document.getElementById("y").value);
    const resultado = x*y;
    document.getElementById("resultado").innerText = resultado;
}
