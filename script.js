let songs = ["songs/song1.mp3","songs/song2.mp3"];
let index = 0;

let audio = document.getElementById("audio");
let title = document.getElementById("title");
let progress = document.getElementById("progress");

function loadSong(){
  audio.src = songs[index];
  title.innerText = songs[index].split("/")[1];
}
loadSong();

function playPause(){
  audio.paused ? audio.play() : audio.pause();
}

function next(){
  index = (index+1)%songs.length;
  loadSong();
  audio.play();
}

function prev(){
  index = (index-1+songs.length)%songs.length;
  loadSong();
  audio.play();
}

audio.ontimeupdate = () =>{
  progress.value = (audio.currentTime / audio.duration) * 100;
};

progress.oninput = () =>{
  audio.currentTime = (progress.value/100)*audio.duration;
};
