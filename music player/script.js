let currentSong = new Audio();
let songs = [
    "songs/29 Palms - National Sweetheart.mp3",
    "songs/Airline - National Sweetheart.mp3",
    "songs/Dogtown - National Sweetheart.mp3",
    "songs/Hot Water - National Sweetheart.mp3"
];
let currentSongIndex = 0;

function setSong(songIndex) {
    currentSongIndex = songIndex;
    currentSong.src = songs[currentSongIndex];
    document.querySelector("h3").innerHTML = decodeURIComponent(songs[currentSongIndex].split("/").pop());
}

setSong(0);

let playBtn = document.querySelector(".btns button:nth-child(2)");
playBtn.addEventListener("click", () => {
    if (currentSong.paused) {
        currentSong.play();
        playBtn.innerHTML = "Pause";
    } else {
        currentSong.pause();
        playBtn.innerHTML = "Play";
    }
});

let prevBtn = document.querySelector(".btns button:nth-child(1)");
prevBtn.addEventListener("click", () => {
    let newIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    setSong(newIndex);
    currentSong.play();
    playBtn.innerHTML = "Pause";
});

let nextBtn = document.querySelector(".btns button:nth-child(3)");
nextBtn.addEventListener("click", () => {
    let newIndex = (currentSongIndex + 1) % songs.length;
    setSong(newIndex);
    currentSong.play();
    playBtn.innerHTML = "Pause";
});

let player = document.querySelector(".player");
let circle = document.querySelector(".circle");

currentSong.addEventListener("timeupdate", () => {
    let percentage = (currentSong.currentTime / currentSong.duration) * 100;
    circle.style.left = percentage + "%";
});

player.addEventListener("click", (e) => {
    let percentage = (e.offsetX / player.offsetWidth);
    currentSong.currentTime = currentSong.duration * percentage;
});

currentSong.addEventListener("ended", () => {
    let newIndex = (currentSongIndex + 1) % songs.length;
    setSong(newIndex);
    currentSong.play();
});
