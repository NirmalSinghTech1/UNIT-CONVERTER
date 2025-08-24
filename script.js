// variables 
const convertBtn = document.getElementById("convert-btn")
let meterFeet = document.getElementById("meter-feet")
let literGallon = document.getElementById("liter-gallon")
let kiloPound = document.getElementById("kilo-pound")
const inputEl = document.getElementById("input-el")
const switchTheme = document.getElementById("switch-theme")

let values = []
// 1 meter = 3.281 feet
// 1 liter = 0.264 gallon
// 1 kilogram = 2.204 pound

convertBtn.addEventListener('click', ()=> {
    localStorage.setItem("myUnit", null)
    localStorage.setItem("myUnit", JSON.stringify(inputEl.value))
    convertUnit()
})

//function to convert units 
function convertUnit(){
    localStorage.setItem("myValues", null)
    let value = inputEl.value
    
    value = JSON.parse(localStorage.getItem("myUnit"))
    
    console.log(value)
    let meterFeetEl = `${value} meters = ${(value * 3.281).toFixed(3)} feet | ${value} feet = ${(value / 3.281).toFixed(3)} meters`
    let literGallonEl = `${value} liters = ${(value * 0.264).toFixed(3)} gallons | ${value} gallons = ${(value / 0.264).toFixed(3)} liters`
    let kiloPoundEl = `${value} kilos = ${(value * 2.204).toFixed(3)} pounds | ${value} pounds = ${(value / 2.204).toFixed(3)} kilos`
    
    values.push(meterFeetEl)
    values.push(literGallonEl)
    values.push(kiloPoundEl)
    
    localStorage.setItem("myValues", JSON.stringify(values))
    // meterFeet.textContent = JSON.parse(localStorage.getItem("myValues"))
    meterFeet.textContent = meterFeetEl
    literGallon.textContent = literGallonEl
    kiloPound.textContent = kiloPoundEl
}

// getting elements from local storage
inputEl.value = JSON.parse(localStorage.getItem("myUnit"))

let valuesOfLocal = JSON.parse(localStorage.getItem("myValues"))

meterFeet.textContent = valuesOfLocal[0]
literGallon.textContent = valuesOfLocal[1]
kiloPound.textContent = valuesOfLocal[2]

// theme switching functionality
let darkmode = localStorage.getItem("darkmode")

if(darkmode === 'active') enableDarkMode()

switchTheme.addEventListener('click', ()=> {
    darkmode = localStorage.getItem("darkmode")
    darkmode != 'active' ? enableDarkMode() : disableDarkMode()
})


function enableDarkMode(){
    document.body.classList.add("darkmode")
    localStorage.setItem("darkmode", "active")
}

function disableDarkMode(){
    document.body.classList.remove("darkmode")
    localStorage.setItem("darkmode", null)
}