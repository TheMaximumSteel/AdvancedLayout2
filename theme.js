document.addEventListener("DOMContentLoaded", function () {
    const button = document.getElementById("applychanges");
    button.addEventListener("click", function () {
        const selectedColor = document.querySelector('input[name="color"]:checked');
        if (!selectedColor) {
            alert("Please select a theme.");
            return;
        }
        const color = selectedColor.value;
        alert(`Theme changed to: ${color}`);
        document.documentElement.style.setProperty("--container-bg", color);
    });
});