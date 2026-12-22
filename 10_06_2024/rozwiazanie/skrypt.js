function zmienCytat(aktualneId, kolejneId) {
    const aktualnyCytat = document.getElementById(aktualneId);
    const kolejnyCytat = document.getElementById(kolejneId);
    
    aktualnyCytat.style.display = "none";    
    kolejnyCytat.style.display = "block";
}


