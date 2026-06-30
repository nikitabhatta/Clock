const hourHand = document.getElementById("hour");
const minuteHand = document.getElementById("minute");
const secondHand = document.getElementById("second");

function updateClock() {
    const now = new Date();

    const hour = now.getHours();
    const minute = now.getMinutes();
    const second = now.getSeconds();


    const hourRotation = (hour % 12 + minute / 60) * 30;
    const minuteRotation = (minute + second / 60) * 6;
    const secondRotation = second * 6;

    hourHand.style.transform = "translateX(-50%) rotate(" + hourRotation + "deg)";
    minuteHand.style.transform = "translateX(-50%) rotate(" + minuteRotation + "deg)";
    secondHand.style.transform = "translateX(-50%) rotate(" + secondRotation + "deg)";
}
const clock = document.querySelector(".clock");
for (let i = 1; i <= 12; i++) {
    const number = document.createElement("div");
    number.classList.add("number");
    number.innerText = i;
    number.style.transform = `rotate(${i * 30}deg)`;
    clock.appendChild(number);
}
updateClock();
setInterval(updateClock, 1000); // 1000- updateclock every 1 second.