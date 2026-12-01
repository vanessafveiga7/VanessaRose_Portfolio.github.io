const textarea = document.getElementById("message");
const counter = document.getElementById("counter");

if (textarea && counter) {
    textarea.addEventListener("input", function () {
        counter.textContent = textarea.maxLength - textarea.value.length;
    });
}