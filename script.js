let imageElement = document.getElementById("image");
let defaultImageWidth = 200;
imageElement.style.width = defaultImageWidth;

let warningMessage = document.getElementById("warningMessage");
let imageWidth = document.getElementById("imageWidth");
let decrementButton = document.getElementById("decrementButton");
let incrementButton = document.getElementById("incrementButton");

function updateWidth() {
    imageElement.style.width = defaultImageWidth + "px";
    imageWidth.textContent = defaultImageWidth;
}

function incrementButtonn() {
    if (defaultImageWidth + 5 > 300) {
        warningMessage.textContent = "The width cannot be more then 300px!";
    } else {
        defaultImageWidth += 5;
        warningMessage.textContent = "";
        updateWidth();
    }
}

function decrementButtonn() {
    if (defaultImageWidth - 5 < 100) {
        warningMessage.textContent = "The width cannot be less then 100px!";
    } else {
        defaultImageWidth -= 5;
        warningMessage.textContent = "";
        updateWidth();
    }
}