"use strict";

import {binToDec, decToBin} from "./conversion_functions.js";
import {isBinaryString, isDecimalString} from "./validate.js";


//UI i logika aplikacji

const elModeBinDec = document.getElementById("modeBinDec");
const elModeDecBin = document.getElementById("modeDecBin");
const elInputLabel = document.getElementById("inputLabel");
const elInputValue = document.getElementById("inputValue");
const elConvert = document.getElementById("convert");
const elResult = document.getElementById("result");
let mode = "";

//przełącznik kierunku konwersji
function setMode(newMode)
{
    mode = newMode
    if(mode === "BIN_DEC")
    {
        elInputLabel.textContent = "Wartosc binarna";
        elInputValue.setAttribute("placeholder", "np. 1111")
        elModeBinDec.disabled = true;
        elModeDecBin.disabled = false;
    }
    else
    {
        elInputLabel.textContent = "Wartosc dziesiętna";
        elInputValue.setAttribute("placeholder", "np. 15")
        elModeDecBin.disabled = true;
        elModeBinDec.disabled = false;
    }

    elResult.textContent = "Wynik: ";
    elInputValue.value = "";
}

elConvert.addEventListener("click", (event)=>
{
    event.preventDefault();
    if (mode === "BIN_DEC")
    {
        if (isBinaryString(elInputValue.value))
            elResult.textContent = "Wynik: " + binToDec(String(elInputValue.value));
        else
            elResult.textContent = "Zostały wprowadzone niepoprawne dane. Dozwolone są jedynie '0' oraz '1'";
    }
    else if (mode === "DEC_BIN")
    {
        if (isDecimalString(elInputValue.value))
            elResult.textContent = "Wynik: " + decToBin(Number(elInputValue.value));
        else
            elResult.textContent = "Zostały wprowadzone niepoprawne dane. Dozwolone są jedynie cyfry z przedziału 0 - 9";
    }
})

elModeBinDec.addEventListener("click", ()=>setMode("BIN_DEC"));
elModeDecBin.addEventListener("click", ()=>setMode("DEC_BIN"));

setMode("BIN_DEC");