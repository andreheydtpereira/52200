
let index = 0;

function move(dir){
const track = document.getElementById('track');
const cards = document.querySelectorAll('.card');
index += dir;

if(index < 0) index = 0;
if(index > cards.length-1) index = cards.length-1;

track.style.transform = `translateX(-${index*270}px)`;
}
