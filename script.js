
function primeiraUltimaLetra() {
    let texto = document.getElementById("textoPrincipal").value;
    document.getElementById("resultado").innerHTML = 
        "Primeira letra: " + texto[0] + " | Última letra: " + texto[texto.length - 1];
}


function contarCaracteres() {
    let texto = document.getElementById("textoPrincipal").value;
    document.getElementById("resultado").innerHTML = 
        "Total de caracteres: " + texto.length;
}

function converterMaiusculas() {
    let texto = document.getElementById("textoPrincipal").value;
    document.getElementById("resultado").innerHTML = 
        "Maiúsculas: " + texto.toUpperCase();
}


function converterMinusculas() {
    let texto = document.getElementById("textoPrincipal").value;
    document.getElementById("resultado").innerHTML = 
        "Minúsculas: " + texto.toLowerCase();
}


function verificarJava() {
    let texto = document.getElementById("textoPrincipal").value;
    document.getElementById("resultado").innerHTML = 
        "Contém java: " + texto.includes("Java");
}

function substituirPalavra() {
    let texto = document.getElementById("textoPrincipal").value;
    let antiga = document.getElementById("palavraAntiga").value;
    let nova = document.getElementById("palavraNova").value;
    document.getElementById("resultado").innerHTML = 
        "Texto alterado: " + texto.replace(antiga, nova);
}


function separarNomes() {
    let texto = document.getElementById("textoPrincipal").value;
    document.getElementById("resultado").innerHTML = 
        "Array gerado: [" + texto.split(" ") + "]";
}


function removerEspacos() {
    let texto = document.getElementById("textoPrincipal").value;
    document.getElementById("resultado").innerHTML = 
        "Sem espaços nas bordas: '" + texto.trim() + "'";
}

function cincoPrimeiros() {
    let texto = document.getElementById("textoPrincipal").value;
    document.getElementById("resultado").innerHTML = 
        "5 primeiros caracteres: " + texto.substring(0, 5);
}


function posicaoPalavra() {
    let texto = document.getElementById("textoPrincipal").value;
    let busca = document.getElementById("palavraBusca").value;
    document.getElementById("resultado").innerHTML = 
        "Posição (índice): " + texto.indexOf(busca);
}