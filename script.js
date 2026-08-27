function hideAll() {

    document.querySelectorAll(".screen").forEach(section => {
        section.classList.add("hidden");
    });

}


function show(sectionId) {

    hideAll();

    document.getElementById(sectionId)
        .classList.remove("hidden");

}


function startSurprise() {

    show("questions");

}


let questionNumber = 0;


const questions = [

    "Kya tum ready ho? ",

    "Kya tum maanogi ki main tumhara favourite biradar hoon? 😌",

    "surprise dekhogi ? 🎁"

];


function answerYes() {

    questionNumber++;

    if (questionNumber < questions.length) {

        document.getElementById("questionText")
            .innerText = questions[questionNumber];

    } else {

        show("gifts");

    }

}


function answerNo() {

    const messages = [

        "to bhag idhar se",

        "Ab YES dabana hi padega ❤️"

    ];

    const randomMessage =
        messages[Math.floor(Math.random() * messages.length)];

    document.getElementById("questionText")
        .innerText = randomMessage;

}


function openGift(number) {

    const message = document.getElementById("giftMessage");

    if (number === 1) {

    message.innerHTML = `
        <div class="rakhi-gift">

            <div class="rakhi-decoration">
                🪢
            </div>

            <div class="rakhi">
                <div class="rakhi-center">❤️</div>
            </div>

            <h2>
                happy raksha bandhan butki ❤️
            </h2>

            <p>
                pehla gift whi h jo tere haath me hai 🫶
            </p>

            <p class="small-rakhi-text">
                Because i think ki tumlog ko bhi kabhi kabhhi accha accha gift
	        milna chahiye....
            </p>

        </div>
    `;

}
    if (number === 2) {

    message.innerHTML = `
        <div class="photo-gift">

            <div class="playing-cards" onclick="openPhotoGallery()">

                <div class="playing-card card-back-1"></div>
                <div class="playing-card card-back-2"></div>

                <div class="playing-card card-main">
                    <span class="card-symbol">♥</span>
                    <span class="card-text">YOU</span>
                    <span class="card-symbol bottom">♥</span>
                </div>

            </div>

            <h2>Something Special 📸</h2>

            <p>
                pyari babu ke liye pyari cheej...
                click karke dekho
            </p>

        </div>
    `;

}

    if (number === 3) {

        message.innerHTML = `
            <div class="gift-surprise">
                <div class="big-emoji">💌</div>

                <h2>One Last Surprise...</h2>

                <p>
                    Ye wala thoda zyada special hai.
                </p>

                <button onclick="showLetter()">
                    Open It ❤️
                </button>
            </div>
        `;

    }

}

function showLetter() {

    show("letter");

    createConfetti();

}


function createConfetti() {

    for (let i = 0; i < 80; i++) {

        const confetti = document.createElement("div");

        confetti.innerText = "✨";

        confetti.style.position = "fixed";

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.top = "-20px";

        confetti.style.fontSize =
            Math.random() * 20 + 10 + "px";

        confetti.style.zIndex = "999";

        document.body.appendChild(confetti);

        const duration =
            Math.random() * 3 + 2;

        confetti.animate(

            [
                {
                    transform: "translateY(0) rotate(0deg)"
                },

                {
                    transform:
                        `translateY(110vh) rotate(720deg)`
                }
            ],

            {
                duration: duration * 1000,

                easing: "linear"
            }

        );

        setTimeout(() => {

            confetti.remove();

        }, duration * 1000);

    }

}

let currentPhoto = 0;

const didiPhotos = [
    "images/srishti1.jpeg",
    "images/srishti2.jpeg",
    "images/srishti3.jpeg",
    "images/srishti4.jpeg",
    "images/srishti5.jpeg"
];


function openPhotoGallery() {

    currentPhoto = 0;

    const gallery = document.createElement("div");

    gallery.className = "photo-gallery";

    gallery.id = "photoGallery";

    gallery.innerHTML = `

        <div class="gallery-box">

            <button
                class="close-gallery"
                onclick="closePhotoGallery()">
                ×
            </button>

            <div class="gallery-photo-container">

                <img
                    id="galleryPhoto"
                    class="gallery-photo"
                    src="${didiPhotos[0]}"
                    alt="BABU">

            </div>

            <h2>babu ❤️</h2>

            <div class="gallery-controls">

                <button onclick="previousPhoto()">
                    ←
                </button>

                <span
                    id="photoCounter"
                    class="photo-counter">
                    1 / 5
                </span>

                <button onclick="nextPhoto()">
                    →
                </button>

            </div>

        </div>

    `;

    document.body.appendChild(gallery);

}


function closePhotoGallery() {

    const gallery =
        document.getElementById("photoGallery");

    if (gallery) {
        gallery.remove();
    }

}


function showPhoto(direction) {

    const photo =
        document.getElementById("galleryPhoto");

    const counter =
        document.getElementById("photoCounter");

    if (!photo) return;


    photo.classList.remove(
        "slide-left",
        "slide-right"
    );

    void photo.offsetWidth;


    if (direction === "next") {

        currentPhoto++;

        if (currentPhoto >= didiPhotos.length) {
            currentPhoto = 0;
        }

        photo.classList.add("slide-left");

    } else {

        currentPhoto--;

        if (currentPhoto < 0) {
            currentPhoto = didiPhotos.length - 1;
        }

        photo.classList.add("slide-right");

    }


    photo.src = didiPhotos[currentPhoto];

    counter.innerText =
        `${currentPhoto + 1} / ${didiPhotos.length}`;

}


function nextPhoto() {

    showPhoto("next");

}


function previousPhoto() {

    showPhoto("previous");

}