function appendToDisplay(value) {
    var display = document.getElementById("display");
    display.value = display.value + value;
}
function clearDisplay() {
    document.getElementById("display").value = "";
}
function deleteChar() {
    var display = document.getElementById("display");
    var text = display.value;
    var newText = "";
    for (var i = 0; i < text.length - 1; i++) {
        newText = newText + text[i];
    }
    display.value = newText;
}
function calculate() {
    var display = document.getElementById("display");
    try {
        display.value = eval(display.value);
    } catch (error) {
        alert("Invalid Expression");
        display.value = "";
    }
}