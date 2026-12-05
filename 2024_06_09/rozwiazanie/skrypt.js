//Sposób 1
/*
const zdjecie = document.getElementById("obrazS");
let aktualneZdjecie = 1;

function nastepne() {
    aktualneZdjecie++;

    if (aktualneZdjecie > 7)
        aktualneZdjecie = 1;

    zdjecie.src = "img/" + aktualneZdjecie + ".jpg";
}

function poprzednie() {
    aktualneZdjecie--;

    if (aktualneZdjecie < 1)
        aktualneZdjecie = 7;

    zdjecie.src = "img/" + aktualneZdjecie + ".jpg";
}
*/

//Sposób 2, reszta z dzielenia zamiast instrukcji warunkowej
const zdjecie = document.getElementById("obrazS");

let iloscZdjec = 7;
let aktualneZdjecie = 1;

function nastepne() {
    aktualneZdjecie = aktualneZdjecie % iloscZdjec + 1;

    zdjecie.src = "img/" + aktualneZdjecie + ".jpg";
}

function poprzednie() {
    aktualneZdjecie = (aktualneZdjecie - 2 + iloscZdjec) % iloscZdjec + 1;

    zdjecie.src = "img/" + aktualneZdjecie + ".jpg";
}
