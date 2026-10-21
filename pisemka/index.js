if("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js")
            .then(registration => {
                console.log("SW registered");
            })
            .error(error => {
                console.log("SW registration failed: ", error)
            });
    })
}


const prepinacscope = document.getElementById("scopeSwitch");
const prepinacdrum = document.getElementById("drumSwitch");

const obrazek = document.getElementById("baslrImg");

prepinacscope.addEventListener("change",prepniObrazek);
prepinacdrum.addEventListener("change",prepniObrazek);

function prepniObrazek(event){
    if(prepinacscope.checked){
        obrazek.src = "BaslrWithScope.png";
    } else if (prepinacdrum){
        obrazek.src = "BaslrWithDrum.png";
    } else if (prepinacdrum.checked && prepinacscope.checked){
        obrazek.src = "BaslrWithScopeAndDrum.png"
    } else {
        obrazek.src = "Baslr.png";
    }
}