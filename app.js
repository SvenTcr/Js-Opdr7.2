let budget = prompt("Wat is uw budget?");
let product = 60;

let resultP = document.getElementById("saldo");

if (budget >= product) {
    resultP.innerHTML = "Je hebt genoeg budget";
    resultP.style.color = "green";
} else {
    resultP.innerHTML = "Je hebt niet genoeg budget";
    resultP.style.color = "red";
}