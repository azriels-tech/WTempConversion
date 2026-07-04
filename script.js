let userInp = document.getElementById('input-number')
const submitBtn = document.getElementById('submit')

const fromFahrenheit = document.getElementById('fromfahrenheit')
const fromCelcius = document.getElementById('fromcelcius')
const fromReamur = document.getElementById('fromreamur')
const fromKelvin = document.getElementById('fromkelvin')

let fahrenheitResult = document.getElementById('fh')
let celciusResult = document.getElementById('ch')
let reamurResult = document.getElementById('reamur')
let kelvinResult = document.getElementById('kv')

let temp;

submitBtn.addEventListener('click', function(){
    Temp_Conversion()
})

function Temp_Conversion(){
    if(fromFahrenheit.checked){
        temp = temp * 9 / 5 + 32
    }
    else if(fromCelcius.checked){
        temp = Number(userInp.value);
        fahrenheit = temp * 9 / 5 + 32; 
        fahrenheitResult.textContent = fahrenheit;

        celcius = temp;
        celciusResult.textContent = celcius;

        kelvin = temp + 273.15;
        kelvinResult.textContent = kelvin;

        reamur = temp * 4 / 5;
        reamurResult.textContent = reamur;
    }
    else if(fromReamur.checked){

    }
    else if(fromKelvin.checked){

    }
    else{
        alert("Choose from what you change the temp")
    }
}