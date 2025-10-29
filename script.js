function fillDadas() {
    var palavrasDadas = ["Maltinha", "Zé/Zés", "Zezócas", "Amiguinhos", "Ricardo", "Ric/Riczão", "Guys", "Fucking", "Velho", "Fui"];

    const dadas = [document.getElementById("dadas1"), document.getElementById("dadas2"), document.getElementById("dadas3"), document.getElementById("dadas4")]

    var rng;

    dadas.forEach(element => {
        rng = Math.floor(Math.random() * palavrasDadas.length);
        element.innerHTML = palavrasDadas[rng];
        palavrasDadas.splice(rng, 1);
    });
}

function fillPuxadas() {
    var palavrasPuxadas = ["Situação/Situation", "Como é lógico", "Á bacano", "Cara d’otário", "Não faço put’ideia", "Pa caraças", "Que nunca mais acaba", "Bater/Bateu o pau", "Trigger/ Tá-me a dar Trigger", "Gaguejar"];

    const puxadas = [document.getElementById("puxadas1"), document.getElementById("puxadas2"), document.getElementById("puxadas3"), document.getElementById("puxadas4")]

    var rng;

    puxadas.forEach(element => {
        rng = Math.floor(Math.random() * palavrasPuxadas.length);
        element.innerHTML = palavrasPuxadas[rng];
        palavrasPuxadas.splice(rng, 1);
    });

}

function fillLixadas() {
    var palavrasLixadas = ["Onomatopeia", "Assobio", "Falar amaricano", "Abusar dos diminutivos", "São Catarino", "Sílvia/Silvinha", "Tinoni", "Negativa positiva", "Como debe-lo ser", "Vai te encher de moscas"];

    const lixadas = [document.getElementById("lixadas1"), document.getElementById("lixadas2"), document.getElementById("lixadas3"), document.getElementById("lixadas4")]

    var rng;

    lixadas.forEach(element => {
        rng = Math.floor(Math.random() * palavrasLixadas.length);
        element.innerHTML = palavrasLixadas[rng];
        palavrasLixadas.splice(rng, 1);
    });
}

function fillCard() {
    fillDadas();
    fillPuxadas();
    fillLixadas();

}

/*function cross(x) {
    if (document.getElementById(x).style.textDecoration != 'none') {
        document.getElementById(x).style.textDecoration = 'none';
    } else {
        document.getElementById(x).style.textDecoration = 'line-through red 2px';
    }
}

function clearcross(){

}*/


fillCard();