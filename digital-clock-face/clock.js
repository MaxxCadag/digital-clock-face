const secondhand = document.querySelector(".second-hand");
const minutehand = document.querySelector(".min-hand");
const hourhand = document.querySelector(".hour-hand");

function setClockFace(){
    // now const variable is not global its local to the method
    const now = new Date();
    const seconds = now.getSeconds();
    const secondsDegrees= ((seconds /60) * 360) + 90;
    secondhand.style.transform = `rotate(${secondsDegrees}deg)`;

    const minutes = now.getMinutes();
    const minutesDegrees = ((minutes /60) * 360) + 90;
    minutehand.style.transform = `rotate(${minutesDegrees}deg)`;

    const hours = now.getHours();
    const hoursDegrees = ((hours /12) * 360) + 90;
    hourhand.style.transform = `rotate(${hoursDegrees}deg)`;

    var time = padTwo(hours) + ":" + padTwo(minutes) + ":" + padTwo(seconds);
    const digitalClockFace = document.querySelector('.time');
    digitalClockFace.innerHTML = time; 
}

function padTwo(number){
    return (number < 10 ? '0' : '') + number; 
}
//1000 milisecond is one second
setInterval(setClockFace, 1000);