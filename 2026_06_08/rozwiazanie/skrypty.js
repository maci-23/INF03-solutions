function licznik() {
    let liczbaOwiedzin = parseInt(localStorage.getItem("odwiedziny"));

    liczbaOwiedzin === null ? liczbaOwiedzin = 0 : liczbaOwiedzin++;
 
    localStorage.setItem("odwiedziny", liczbaOwiedzin);

    document.querySelector("#licznikWejsc").textContent = "Liczba wejść na stronę: " + liczbaOwiedzin;
}

document.addEventListener("DOMContentLoaded", licznik());
