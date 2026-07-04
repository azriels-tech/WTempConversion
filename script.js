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

const checkboxes = document.querySelectorAll('.onecheck')

checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        if (this.checked) {
            checkboxes.forEach(box => {
              if (box !== this) box.checked = false;
            });
        }
    });
});

function Temp_Conversion(){
    temp = Number(userInp.value);
    
    if(fromFahrenheit.checked){
        fahrenheit = temp;
        fahrenheitResult.textContent = fahrenheit.toFixed(2);

        celcius = (temp - 32) * 5 / 9;
        celciusResult.textContent = celcius.toFixed(2); 

        kelvin = ((temp - 32) * 5 / 9) + 273.15;
        kelvinResult.textContent = kelvin.toFixed(2);
        
        reamur = (temp - 32) * 4 / 9;
        reamurResult.textContent = reamur.toFixed(2);
    }
    else if(fromCelcius.checked){
        fahrenheit = temp * 9 / 5 + 32; 
        fahrenheitResult.textContent = fahrenheit.toFixed(2);

        celcius = temp;
        celciusResult.textContent = celcius.toFixed(2);

        kelvin = temp + 273.15;
        kelvinResult.textContent = kelvin.toFixed(2);

        reamur = temp * 4 / 5;
        reamurResult.textContent = reamur.toFixed(2);
    }
    else if(fromReamur.checked){
        fahrenheit = (temp * 9 / 4) + 32;
        fahrenheitResult.textContent = fahrenheit.toFixed(2);

        celcius = temp * 5 / 4;
        celciusResult.textContent = celcius.toFixed(2);

        kelvin = (temp * 5 / 4) + 273.15;
        kelvinResult.textContent = kelvin.toFixed(2);
        
        reamur = temp;
        reamurResult.textContent = reamur.toFixed(2);
    }
    else if(fromKelvin.checked){
        fahrenheit = ((temp - 273.15) * 9 / 5) + 32;
        fahrenheitResult.textContent = fahrenheit.toFixed(2);

        celcius = temp - 273.15;
        celciusResult.textContent = celcius.toFixed(2); 

        kelvin = temp;
        kelvinResult.textContent = kelvin.toFixed(2);
        
        reamur = (temp - 273.15) * 4 / 5;
        reamurResult.textContent = reamur.toFixed(2);
    }
    else{
        alert("Choose The Temp")
    }
}