const targetDate = new Date("2026-12-16T00:00:00"); //Data da celebração
const countDownElement = document.getElementById("countdown-timer");
const celebrationElement = document.querySelector(".highlight")
const buttons = document.querySelector(".buttons")
const snowContainer = document.querySelector(".snow-container");

async function updateCountdown(){
    const now = new Date();
    const difference = targetDate - now;

    if(difference <= 0){
        // Quando a data é alcançada
        countDownElement.classList.add("hidden");
        celebrationElement.classList.remove("hidden");
        buttons.classList.remove("hidden");
    }
    // Atualizar contagem regressiva
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    countDownElement.textContent = `${days>=10? days: "0"+ days}:${hours>=10? hours: "0" + hours}:${minutes>=10? minutes: "0" + minutes}:${seconds>=10? seconds: "0" + seconds}`;
}

async function createSnow(){
    const snowFlake = document.createElement("div");
    snowFlake.classList.add("snow");
    snowFlake.style.left = Math.random() * 100 + "vw";
    snowFlake.style.width = snowFlake.style.height = Math.random() * 5 + 5 + "px";
    snowFlake.style.animationDuration = Math.random() * 3 + 2 + "s";
    snowContainer.appendChild(snowFlake);

    setTimeout(() => {
        snowFlake.remove();
    }, 5000);
}
setInterval(createSnow, 100);
setInterval(updateCountdown, 1000);
updateCountdown();
