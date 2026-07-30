const songs = [
{
    title: "Apna Bana Le",
    artist: "Arijit Singh, Pritam",
    src: "songs/song1.mp3",
    cover: "images/songbackground.jpg"
},
{
    title: "Tu Chahiye",
    artist: "Atif Aslam",
    src: "songs/song2.mp3",
    cover: "images/songbackground2.jpg"
},
{
    title: "Arz Kiya Hai",
    artist: "Anuv Jain",
    src: "songs/song3.mp3",
    cover: "images/songbackground3.jpg"
}
];

const audio = document.getElementById("audio");
const cover = document.getElementById("cover");
const title = document.getElementById("title");
const artist = document.getElementById("artist");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");
const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

const volume = document.getElementById("volume");
const muteBtn = document.getElementById("mute");

let songIndex = 0;

loadSong(songIndex);

function loadSong(index){

title.textContent = songs[index].title;
artist.textContent = songs[index].artist;

cover.src = songs[index].cover;

audio.src = songs[index].src;

}

playBtn.addEventListener("click",()=>{

if(audio.paused){

audio.play();

playBtn.innerHTML='<i class="fa-solid fa-pause"></i>';

}else{

audio.pause();

playBtn.innerHTML='<i class="fa-solid fa-play"></i>';

}

});

nextBtn.addEventListener("click",()=>{

songIndex++;

if(songIndex>=songs.length){

songIndex=0;

}

loadSong(songIndex);

audio.play();

playBtn.innerHTML='<i class="fa-solid fa-pause"></i>';

});

prevBtn.addEventListener("click",()=>{

songIndex--;

if(songIndex<0){

songIndex=songs.length-1;

}

loadSong(songIndex);

audio.play();

playBtn.innerHTML='<i class="fa-solid fa-pause"></i>';

});

audio.addEventListener("timeupdate",()=>{

progress.max=audio.duration;

progress.value=audio.currentTime;

let min=Math.floor(audio.currentTime/60);
let sec=Math.floor(audio.currentTime%60);

if(sec<10) sec="0"+sec;

currentTime.textContent=min+":"+sec;

let dmin=Math.floor(audio.duration/60)||0;
let dsec=Math.floor(audio.duration%60)||0;

if(dsec<10) dsec="0"+dsec;

duration.textContent=dmin+":"+dsec;

});

progress.addEventListener("input",()=>{

audio.currentTime=progress.value;

});

volume.addEventListener("input",()=>{

audio.volume=volume.value/100;

});

muteBtn.addEventListener("click",()=>{

audio.muted=!audio.muted;

if(audio.muted){

muteBtn.innerHTML='<i class="fa-solid fa-volume-xmark"></i>';

}else{

muteBtn.innerHTML='<i class="fa-solid fa-volume-high"></i>';

}

});

audio.addEventListener("ended",()=>{

songIndex++;

if(songIndex>=songs.length){

songIndex=0;

}

loadSong(songIndex);

audio.play();

});