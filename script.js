
/* OPEN THE BIRTHDAY SURPRISE */
function openSurprise() {

    const firstPage = document.querySelector(".birthday-card");
    const cakePage = document.getElementById("cakePage");

    firstPage.style.display = "none";

    cakePage.classList.add("show");

}


/* BLOW OUT THE CANDLES */
function blowCandles() {

    const cake = document.getElementById("birthdayCake");
    const message = document.getElementById("cakeMessage");
    const button = document.getElementById("blowButton");

    button.disabled = true;

    cake.classList.add("changing");

    setTimeout(function() {

        cake.onload = function() {
            cake.classList.remove("changing");
        };

        cake.onerror = function() {
            cake.classList.remove("changing");
            message.textContent = "Your wish has been made! ♡";
            console.error("Could not load images/blownoutcandles.webp");
        };

        cake.src = "images/blownoutcandles.webp";

        message.textContent =
            "Your wish has been made! Happy Birthday! ♡";

        button.style.display = "none";

        document.getElementById("nextPageButton").style.display =
            "inline-block";

    }, 500);

}


/* MOVE TO THE CAT PAGE */
function goToCatPage() {

    const cakePage = document.getElementById("cakePage");
    const catPage = document.getElementById("catPage");

    cakePage.classList.remove("show");
    cakePage.style.display = "none";

    catPage.classList.add("show");

}


/* IF HE PRESSES NO */
function answerNo() {
    document.getElementById("catPage").classList.remove("show");
    document.getElementById("noPage").classList.add("show");
}

/* TRY AGAIN */
function tryAgain() {
    document.getElementById("noPage").classList.remove("show");
    document.getElementById("catPage").classList.add("show");
}

/* IF HE PRESSES YES */
function answerYes() {

    document.getElementById("catPage").classList.remove("show");

    document.getElementById("surpriseMenuPage").classList.add("show");

}
/* YOUR PERSONAL LETTER */

const birthdayLetter = `From the first day I saw you I don’t know what made me attract towards you, that time I thought it was nothing but now my day feels incomplete without talking to you.

Your absence scares me and your presence calms me. I just thank god that you were born, you are the greatest gift which god has given after you came in my life, my everything changed I got everything that I dreamed of and for the first time after many years I am smiling with my real smile.

This is not even enough I don’t even know how to express that how happy I am with you and how much I love you.

I just pray that you are always happy and I pray there’s no problems in your life. I just want your happiness and nothing else. I just love you that I cant express.

I hope we stay like this forever and ever.

Happppyyyyyyyyyy Birthdayyyyyyyy Babyyyyyyyyyyyyyyyyyyyyyyyyy!!!!!!!!!`;

let typingTimer;

/* OPEN THE PERSONAL LETTER */

function openLetter() {

    document.getElementById("surpriseMenuPage").classList.remove("show");

    const letterPage = document.getElementById("letterPage");
    const envelope = document.getElementById("envelope");
    const typedLetter = document.getElementById("typedLetter");
    const signature = document.querySelector(".letter-signature");

    letterPage.classList.add("show");

    envelope.classList.remove("open");
    typedLetter.textContent = "";
    signature.classList.remove("visible");

    clearInterval(typingTimer);

    // Open the envelope
    setTimeout(() => {
        envelope.classList.add("open");
    }, 700);

    // Start typing after the envelope opens
    setTimeout(() => {

        let index = 0;

        typingTimer = setInterval(() => {

            if (index < birthdayLetter.length) {

                typedLetter.textContent += birthdayLetter[index];
                index++;

            } else {

                clearInterval(typingTimer);
                signature.classList.add("visible");

            }

        }, 35);

    }, 1900);
}


/* RETURN TO SURPRISE COLLECTION */

function backToSurprises() {

    clearInterval(typingTimer);

    document.getElementById("letterPage").classList.remove("show");
    document.getElementById("flowersPage").classList.remove("show");

    document.getElementById("surpriseMenuPage").classList.add("show");
    document.getElementById("memoryBookPage").classList.remove("show");
    document.getElementById("finalPage").classList.remove("show");

}
/* OPEN FLOWERS PAGE */

function openFlowers() {

    document.getElementById("surpriseMenuPage").classList.remove("show");
    document.getElementById("flowersPage").classList.add("show");

}
/* REVEAL FLOWER NOTE */

function revealFlowerNote() {

    document.getElementById("flowerNote").classList.toggle("visible");

}
/* OPEN MEMORY BOOK */

function openMemoryBook() {
    document.getElementById("surpriseMenuPage").classList.remove("show");

    document.getElementById("memoryBookPage").classList.add("show");

    document.querySelector(".album-cover").style.display = "block";
    document.getElementById("albumInside").classList.remove("show");

    currentMemory = 0;
    displayMemory();
}
/* MEMORY ALBUM */

const memories = [
    {
        image: "images/memory1.webp",
        title: "Memory No. 1 ♡",
        caption: "A little moment to remember."
    },
    {
        image: "images/memory2.webp",
        title: "A Proud Moment",
        caption: "Every achievement deserves to be celebrated."
    },
    {
        image: "images/memory3.webp",
        title: "Little Memories",
        caption: "A little throwback to the good old days."
    },
    {
        image: "images/memory4.webp",
        title: "The Beginning",
        caption: "A tiny little bundle of memories."
    },
    {
        image: "images/memory5.webp",
        title: "Childhood Days",
        caption: "Some memories never get old."
    },
    {
        image: "images/memory6.webp",
        title: "A Beautiful Moment",
        caption: "A picture worth keeping forever."
    },
    {
        image: "images/memory7.webp",
        title: "One More Memory",
        caption: "Here's to many more adventures."
    }
];

let currentMemory = 0;

function openAlbum() {

    document.querySelector(".album-cover").style.display = "none";

    document.getElementById("albumInside").classList.add("show");

    currentMemory = 0;
    displayMemory();

}

function displayMemory() {

    const memory = memories[currentMemory];

    document.getElementById("memoryPhoto").src = memory.image;
    document.getElementById("memoryTitle").textContent = memory.title;
    document.getElementById("memoryCaption").textContent = memory.caption;

    document.getElementById("pageNumber").textContent =
        String(currentMemory + 1).padStart(2, "0") + " / 07";

    document.getElementById("previousButton").disabled =
        currentMemory === 0;

    document.getElementById("nextButton").disabled =
        currentMemory === memories.length - 1;

}

function changeMemory(direction) {
    const page = document.getElementById("memoryPage");

    if (direction === "next" && currentMemory >= memories.length - 1) return;
    if (direction === "previous" && currentMemory <= 0) return;

    page.className = "memory-page";

    page.classList.add(
        direction === "next" ? "turn-out-next" : "turn-out-previous"
    );

    setTimeout(() => {
        currentMemory += direction === "next" ? 1 : -1;

        displayMemory();

        page.className = "memory-page";

        void page.offsetWidth;

        page.classList.add(
            direction === "next" ? "turn-in-next" : "turn-in-previous"
        );
    }, 300);
}

function nextMemory() {
    changeMemory("next");
}

function previousMemory() {
    changeMemory("previous");
}

function backToAlbumCover() {

    document.getElementById("albumInside").classList.remove("show");

    document.querySelector(".album-cover").style.display = "block";

}
function openFinalPage() {
    document.getElementById("surpriseMenuPage").classList.remove("show");
    document.getElementById("finalPage").classList.add("show");
}

/* PASSWORD PAGE */

function pressKey(number) {
    const input = document.getElementById("passwordInput");

    if (input.value.length < 2) {
        input.value += number;
    }
}

function clearPassword() {
    document.getElementById("passwordInput").value = "";
}

function checkPassword() {
    const input = document.getElementById("passwordInput");

    if (input.value === "01") {

        document.getElementById("passwordPage").style.display = "none";

        document.getElementById("wrongPasswordPage").classList.remove("show");

        document.getElementById("celebrationPage").classList.add("show");

    } else {

        document.getElementById("passwordPage").style.display = "none";

        document.getElementById("wrongPasswordPage").classList.add("show");

        input.value = "";
    }
}

function tryPasswordAgain() {
    document.getElementById("wrongPasswordPage").classList.remove("show");

    document.getElementById("passwordPage").style.display = "flex";
}

function continueToBirthday() {
    document.getElementById("celebrationPage").classList.remove("show");

    document.querySelector(".birthday-card").style.display = "block";
}