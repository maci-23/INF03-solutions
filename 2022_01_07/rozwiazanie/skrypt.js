function miniatury(obraz) {
    document.getElementById("zdjecie").src = "img/" + obraz;
}

function polubienie() {
    const zdjecie2 = document.getElementById("zdjecie2");

    zdjecie2.src.includes("img/icon-on.png") ? zdjecie2.src = "img/icon-off.png" : zdjecie2.src = "img/icon-on.png";
}
