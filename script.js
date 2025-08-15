function converter() {
    const inputTemp = parseFloat(document.getElementById("num").value);
    const unit = document.getElementById("unit").value;

    let convertedTemp;

    if (isNaN(inputTemp)) {
        document.getElementById("result").textContent = `Please enter a valid number.`;
    }

    else if (unit == 'Celsius') {

        convertedTemp = (inputTemp * 9/5) + 32
        document.getElementById("result").textContent = `Result: ${inputTemp} °C = ${convertedTemp} °F`
    }
    else if (unit == 'Fahrenheit') {
        convertedTemp = (inputTemp -32) * 5/9
        document.getElementById("result").textContent = `Result: ${inputTemp} °F = ${convertedTemp} °C`

    }

}