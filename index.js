let stateMode = false;
let fanSpeed = 0;
let temperature = 16;
let tempIncrease = true;
let fanIncreasing = true;

function updateScreen() {
  document.getElementById("mode").innerText = stateMode ? "ON" : "OFF";
  document.getElementById("temperature").innerText = temperature + "°C";
  document.getElementById("fanSpeed").innerText = "FAN " + fanSpeed;

  const screen = document.querySelector(".screen");
  if (stateMode) {
    screen.classList.add("on");
  } else {
    screen.classList.remove("on");
  }
}

function openMode() {
  stateMode = true;
  fanSpeed = 1;
  temperature = 16;
  fanIncreasing = true;
  updateScreen();
}

function closeMode() {
  stateMode = false;
  fanSpeed = 0;
  temperature = 16;
  fanIncreasing = false;
  updateScreen();
}

function toggleFan() {
  if (stateMode == false) {
    openMode();
  } else {
    closeMode();
  }
}

function changeFanSpeed() {
  if (fanSpeed < 3 && fanIncreasing == true && stateMode == true) {
    fanSpeed++;
    if (fanSpeed == 3) fanIncreasing = false;
    updateScreen();
  } else {
    if (fanSpeed > 1) {
      fanSpeed--;
      updateScreen();
    }
    if (fanSpeed == 1) {
      fanIncreasing = true;
      updateScreen();
    }
  }
}

function increaseTemp() {
  if (tempIncrease == true && stateMode == true) {
    if (temperature < 29) {
      temperature += 1;
      updateScreen();
    }
  }
}

function decreaseTemp() {
  if (temperature > 16 && stateMode == true) {
    temperature--;
    updateScreen();
  }
}

//task5
// const button = document.getElementById('calculateBtn');
// button.addEventListener('click', function() {
function task5() {
  let electricty = +prompt("please enter the electricity consumption in kWh");

  let electrictyCost = 0;
  let finalcost = 0;
  let vat = 0;
  let serviceFee = 5;
  let service = 0;

  if (electricty > 0) {
    if (electricty <= 100) {
      electrictyCost = electricty * 0.75;
      console.log("ElectrictyCost " + electrictyCost);
    } else if (electricty > 100) {
      let rest = electricty - 100;
      electrictyCost = 100 * 0.75 + rest * 1.2;
      console.log("electrictyCost " + electrictyCost);
    }

    service = confirm("Do you want optional service");
    if (service == true) {
      electrictyCost = electrictyCost + serviceFee;
      console.log("Electricty Cost with fee " + electrictyCost);
    }
    vat = (14 / 100) * electrictyCost;
    finalcost = electrictyCost + vat;
    console.log("VAT " + vat);
    alert("Final Cost is " + finalcost);
    console.log("Final Cost is " + finalcost);
  } else {
    alert(" Invalid Number");
    console.log("Invalid Number");
  }
}
