document.addEventListener("DOMContentLoaded", function() {

    const colorBox = document.getElementById("color-box");
    const picker = document.getElementById("color-picker");
    const button = document.getElementById("change-color-btn");

    let selectedColor = picker.value;

    picker.addEventListener("input", function() {
        selectedColor = picker.value;
        button.style.backgroundColor = selectedColor;
    });

    button.addEventListener("click", function() {
        colorBox.style.background = selectedColor;
    });

});