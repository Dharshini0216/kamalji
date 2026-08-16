// ===============================
// Love Letter Script
// ===============================

const envelope = document.getElementById("envelope");
const popup = document.getElementById("popup");
const music = document.getElementById("bgMusic");

// Open Envelope
function openLetter() {

    envelope.classList.add("open");

    setTimeout(() => {
        popup.classList.add("show");
    }, 700);

}

// Close Letter
function closeLetter() {

    popup.classList.remove("show");

    envelope.classList.remove("open");

    pauseMusic();

}

// Play Music
function playMusic() {

    music.play().catch(() => {
        alert("Click Play Music again if your browser blocks autoplay.");
    });

}

// Pause Music
function pauseMusic() {

    music.pause();

}

// Close when clicking outside
popup.addEventListener("click", function(e){

    if(e.target === popup){

        closeLetter();

    }

});

// ESC key
document.addEventListener("keydown", function(e){

    if(e.key === "Escape"){

        closeLetter();

    }

});

// ===============================
// Floating Hearts
// ===============================

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random()*100 + "vw";

    heart.style.fontSize = (15 + Math.random()*20) + "px";

    heart.style.animationDuration = (5 + Math.random()*5) + "s";

    document.body.appendChild(heart);

    setTimeout(function(){

        heart.remove();

    },10000);

}

setInterval(createHeart,350);

let stream;


function openCamera(){

    let video=document.getElementById("cameraView");

    video.style.display="block";

    document.getElementById("captureBtn").style.display="inline-block";


    navigator.mediaDevices.getUserMedia({

        video:true

    })

    .then(function(s){

        stream=s;

        video.srcObject=stream;

    })

    .catch(function(error){

        alert("Camera permission denied");

    });

}



function capturePhoto(){

    console.log("Capture clicked");


    let video = document.getElementById("cameraView");
    let canvas = document.getElementById("canvas");
    let image = document.getElementById("capturedImage");
    let frame = document.getElementById("photoFrame");


    if(video.readyState !== 4){

        alert("Camera is not ready yet. Wait 2 seconds.");

        return;

    }


    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;


    let ctx = canvas.getContext("2d");


    ctx.drawImage(
        video,
        0,
        0,
        canvas.width,
        canvas.height
    );


    let photo = canvas.toDataURL("image/png");


    console.log("Photo created");


    image.src = photo;


    frame.style.display = "block";


}