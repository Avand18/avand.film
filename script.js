function openVideo(src){
    const modal = document.getElementById("videoModal");
    const player = document.getElementById("videoPlayer");
    player.src = src;
    modal.style.display = "flex";
    player.play();
}

function closeVideo(){
    const modal = document.getElementById("videoModal");
    const player = document.getElementById("videoPlayer");
    player.pause();
    player.src = "";
    modal.style.display = "none";
}
function openCinema(src){
    const cinema = document.getElementById("cinema");
    const video = document.getElementById("cinemaVideo");

    cinema.style.display = "flex";
    video.src = src;
    video.requestFullscreen?.();
    video.play();
}

function closeCinema(){
    const cinema = document.getElementById("cinema");
    const video = document.getElementById("cinemaVideo");

    video.pause();
    video.src = "";
    cinema.style.display = "none";
    document.exitFullscreen?.();
}
const intro = document.getElementById("intro");
const sound = document.getElementById("introSound");

intro.addEventListener("click", () => {
    sound.currentTime = 0;
    sound.play();

    intro.style.transition = "1.5s";
    intro.style.opacity = "0";

    setTimeout(() => {
        intro.style.display = "none";
    }, 1000);
});
