
// Avengers Doomsday Countdown

// Example target date
const targetDate = new Date("December 18, 2026 00:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const distance = targetDate - now;

    const timer = document.getElementById("countdown");

    if (distance <= 0) {
        timer.innerHTML = "THE DOOMSDAY IS HERE!";
        return;
    }

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (distance / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (distance / 1000) % 60
    );

    timer.innerHTML =
        `${days}D : ${hours}H : ${minutes}M : ${seconds}S`;
}

updateCountdown();
setInterval(updateCountdown, 1000);
