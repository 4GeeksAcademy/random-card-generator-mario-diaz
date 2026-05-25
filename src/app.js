import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {
  let cardSymbols = ['♠', '♥', '♦', '♣']
  let cardNumbers = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']
  let randomSymbol = cardSymbols[Math.floor(Math.random() * cardSymbols.length)]
  let randomNumber = cardNumbers[Math.floor(Math.random() * cardNumbers.length)]

  console.log(randomNumber)
  console.log(randomSymbol)

  let palo_top = document.querySelector(".palo-top")
  palo_top.innerHTML = randomSymbol

  let palo_bottom = document.querySelector(".palo-bottom")
  palo_bottom.innerHTML = randomSymbol

  let number = document.querySelector(".number")
  number.innerHTML = randomNumber


  if (randomSymbol === '♥' || randomSymbol === '♦') {
    palo_top.classList.add("text-danger")
    palo_bottom.classList.add("text-danger")
  }
}


