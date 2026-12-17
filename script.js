
const messages = [
    "Are you sure?",
    "Really sure??",
    "Are you positive?"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');

    messageIndex++;

    yesButton.style.fontSize = `${24 + messageIndex * 15}px`;

    if (messageIndex >= 4) {
        noButton.remove();
        return;
    }

    noButton.textContent = messages[messageIndex - 1];
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}

