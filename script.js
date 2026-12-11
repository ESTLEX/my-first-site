let myName = "ESTLEX";
const myAge = 14;

console.log(myName);
console.log(myAge);
function sayHellop() {
  console.log("Привет, я функция!");
}

// Вызов функции:
sayHellop();









const button = document.getElementById("toggleBtn");
const p = document.getElementById("secretText");

button.addEventListener("click", function() {
    if (p.style.display === "none") {
        // Если скрыт, показываем
        p.style.display = "block";
        button.textContent = "Скрыть текст";
    } else {
        // Если виден, скрываем
        p.style.display = "none";
        button.textContent = "Показать текст";
    }
});