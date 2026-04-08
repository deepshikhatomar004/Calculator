let inputBox = document.getElementById("inputBox");
let buttons = document.querySelectorAll("button");

let data = "";

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    let value = btn.innerText.trim();

    if (value === "AC") {
      data = "";
      inputBox.value = "";
    } 
    else if (value === "DEL") {
      data = data.slice(0, -1);
      inputBox.value = data;
    } 
    else if (value === "=") {
      try {
        data = eval(data).toString();
        inputBox.value = data;
      } catch {
        inputBox.value = "Error";
        data = "";
      }
    } 
    else {
      data += value;
      inputBox.value = data;
    }
  });
});