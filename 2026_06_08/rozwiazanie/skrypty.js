function licznik() {
    let liczbaOwiedzin = localStorage.getItem("odwiedziny");

    if (liczbaOwiedzin === null) liczbaOwiedzin = 0;
    
    liczbaOwiedzin = parseInt(liczbaOwiedzin);
    liczbaOwiedzin++;
    
    localStorage.setItem("odwiedziny", liczbaOwiedzin);

    document.querySelector("#licznikWejsc").textContent = "Liczba wejść na stronę: " + liczbaOwiedzin;
}

document.addEventListener("DOMContentLoaded", licznik());