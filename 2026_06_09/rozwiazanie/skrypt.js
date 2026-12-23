const lista = document.getElementById("lista");

function dodaj(nazwaPotrawy) {
    const elementListy = document.createElement("li");

    elementListy.textContent = nazwaPotrawy;

    lista.appendChild(elementListy);
}

function wyczysc() {
    lista.innerHTML = "";
}

function zatwierdz() {
    alert("Zamówienie zostało przekazane do realizacji");
}