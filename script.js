const hourHand = document.getElementById("hour");
const minuteHand = document.getElementById("minute");
const secondHand = document.getElementById("second");

function updateClock() {
    const now = new Date();

    const hour = now.getHours();
    const minute = now.getMinutes();
    const second = now.getSeconds();


    let hour12 = hour % 12;

    let hourRotation = hour12 * 30 + minute * 0.5;
    let minuteRotation = minute * 6;
    let secondRotation = second * 6;

    hourHand.style.transform = "translateX(-50%) rotate(" + hourRotation + "deg)";
    minuteHand.style.transform = "translateX(-50%) rotate(" + minuteRotation + "deg)";
    secondHand.style.transform = "translateX(-50%) rotate(" + secondRotation + "deg)";
}
updateClock();
setInterval(updateClock, 1000); // 1000- updateclock every 1 second