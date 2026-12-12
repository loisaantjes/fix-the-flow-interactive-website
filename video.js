//Stap 1: Query de input waar je iets mee wil doen.
var voornaam = document.querySelector("#voornaam");

//Stap 2: Met een EventListener kun je naar het invalid event luisteren.
voornaam.addEventListener('invalid', function() {

//Stap 3: Vervolgens kun je daar iets mee doen, in plaats van de classList kan je met de setCustomValidity() een eigen melding instellen.
    voornaam.setCustomValidity("Niets vergeten? Een naam zou handig zijn:)");

});
