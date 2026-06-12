const player = document.getElementById("player");

function playSurah(id){
player.src =
"https://server8.mp3quran.net/minsh/" + id + ".mp3";

player.play();
}