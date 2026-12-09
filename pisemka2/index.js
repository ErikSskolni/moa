if("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js")
            .then(registration => {
                console.log("SW registered");
            })
            .catch(error => {
                console.log("SW registration failed: ", error);
            });
    });
}

function spocitej() {
    const nap = parseFloat(document.getElementById("napeti").value);
    const pro = parseFloat(document.getElementById("proud").value);
    const odp = parseFloat(document.getElementById("odpor").value);

    console.log("Napeti: " + nap);
    console.log("Proud: " + pro);
    console.log("Odpor: " + odp);

    let vysledek;
    let error;

    //kontrola vstupu
    if((isNaN(nap) && isNaN(pro)) || (isNaN(pro) && isNaN(odp)) || (isNaN(odp) && isNaN(nap))) {
        //jestlize to spadne sem, tak nejmene jeden operand neni cislo
        document.getElementById("error").textContent = "Nelze spocitat";
    } else if (((isNaN(odp)) && (pro === 0)) || ((isNaN(pro)) && (odp === 0))) {
        document.getElementById("error").textContent = "Nelze delit nulou";
    } else if (!isNaN(pro) && !isNaN(nap) && !isNaN(odp)){
        document.getElementById("error").textContent = "Nelze spocitat";
    } else if (isNaN(nap)){
        vysledek = pro * odp;
        document.getElementById("napeti").value = vysledek;
        document.getElementById("error").textContent = "";
    } else if (isNaN(pro)){
        vysledek = nap / odp;
        document.getElementById("proud").value = vysledek;
        document.getElementById("error").textContent = "";
    } else if (isNaN(odp)){
        vysledek = nap / pro;
        document.getElementById("odpor").value = vysledek;
        document.getElementById("error").textContent = "";
    }
}
