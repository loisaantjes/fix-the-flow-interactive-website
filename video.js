// Stap 1: Selecteer de button waarmee ik meer video's toon
var button = document.querySelector(".toon-meer");

// Stap 2: Wacht tot iemand op de button klikt
button.addEventListener("click", function() {

    // Stap 3: Zoek de eerste twee verborgen video's
    var videos = document.querySelectorAll(".video-item-link.verbergen");

//Twee aparte controles:
//Als de eerste video bestaat, verwijder dan de class verbergen van die video
if (videos[0]) {
    videos[0].classList.remove("verbergen");
}

//Als de tweede video bestaat, verwijder dan de class verbergen van die video
if (videos[1]) {
    videos[1].classList.remove("verbergen");
}

    // Controleer of er nog verborgen video's zijn
    var verborgenVideos = document.querySelectorAll(".video-item-link.verbergen");

    // Verberg de button als er geen verborgen video's meer zijn
    if (verborgenVideos.length === 0) {
        button.style.display = "none";
    }

});

//Stap 1: Query de input waar je iets mee wil doen.
var voornaam = document.querySelector("#voornaam");

//Stap 2: Met een EventListener kun je naar het invalid event luisteren.
voornaam.addEventListener('invalid', function() {

//Stap 3: Vervolgens kun je daar iets mee doen, in plaats van de classList kan je met de setCustomValidity() een eigen melding instellen.
    voornaam.setCustomValidity("Niets vergeten? Een naam zou handig zijn:)");

});


