const sekcjaLewa = document.getElementById("lewa");
const sekcjaPrawa = document.getElementById("prawa");

let aktualnyGracz = "img/o";

function gra(obraz) {
    if (obraz.getAttribute("src") !== "img/nic.png")  
        return;
    
    if (aktualnyGracz === "img/o") {
        obraz.src = "img/o.png";

        sekcjaLewa.style.visibility = "hidden";
        sekcjaPrawa.style.visibility = "visible";

        aktualnyGracz = "img/x";
    } else if (aktualnyGracz === "img/x") {
        obraz.src = "img/x.png";

        sekcjaLewa.style.visibility = "visible";
        sekcjaPrawa.style.visibility = "hidden";

        aktualnyGracz = "img/o"; 
    }
}