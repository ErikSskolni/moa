if("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js")
      .then(registration => {
        console.log("SW registered");
      })
      .error(error => {
        console.log("SW registration failed: ", error);
      });
  });
}

//promenna s hodnotou citace
let conter = 0;
//konstanty
const MAX_COUNTER_VAL = 10;
const MIN_COUNTER_VAL = -10;

function add() {
  counter++;
  document.getElementById("counter_span").innerText = counter;
}

function sub() {
  counter--;
  document.getElementById("counter_span").innerText = counter;
}

function reset() {
  counter = 0;
  document.getElementById("counter_span").innerText = counter;
}

function upravCounter(operation){
  //kontrola double
  let pom = 1;

}

function upravCounter(operation) {
  //podle parametru zvolime operaci
  switch (operation){
    case "add":
      if (counter < MAX_COUNTER_VAL){
      counter++;
      }
      break;
    case "sub":
      if (counter > MIN_COUNTER_VAL){
      counter--;
      }
      break;
    case "reset":
      counter = 0;
      break;
  }
  //aktualizuju hodnotu counteru ve spanu
  document.getElementById("counter_span").innerText = counter;
}