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

const obrazek = document.getElementById("basrlImg");

prepinacscope.addEventListener("change",prepniObrazek);
prepinacdrum.addEventListener("change",prepniObrazek);

function prepniObrazek(event){
    if(!prepinacscope.checked && !prepinacdrum.checked){
        obrazek.src = "Basrl.png";
    } else if (prepinacdrum.checked && prepinacscope.checked){
        obrazek.src = "BasrlWithScopeAndDrum.png";
    } else if (prepinacscope.checked){
        obrazek.src = "BasrlWithScope.png"
    } else if (prepinacdrum.checked){
        obrazek.src = "BasrlWithDrum.png";
    }
}