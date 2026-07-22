/* ===========================
   CONFIG
=========================== */

const CONFIG = {
    whatsapp: "https://courtney-429701.happy-talking.org/b/6Er91GGw5ZWl06jZ0ogzfa5y2_a",
    telegram: "https://magali5194.royaltykendal.me/i/69ac7fcf-5e6e-3b06-9e2d-c645bae55536",
    tinder: "https://sabryna6677.royaltykendal.me/i/52a178b5-5819-30af-90f0-e28b1662a7f8"
};

/* ===========================
   SET LINK
=========================== */

document.getElementById("btnWhatsapp").href = CONFIG.whatsapp;
document.getElementById("btnTelegram").href = CONFIG.telegram;
document.getElementById("btnTinder").href = CONFIG.tinder;

/* ===========================
   DETECT LANGUAGE
=========================== */

let lang = navigator.language.toLowerCase();

if (lang.startsWith("pt")) {
    lang = "pt";
} else if (lang.startsWith("es")) {
    lang = "es";
} else {
    lang = "en";
}

/* ===========================
   TRANSLATION
=========================== */

if (typeof translations !== "undefined" && translations[lang]) {

    const t = translations[lang];

    document.getElementById("title").textContent = t.title;
    document.getElementById("subtitle").textContent = t.subtitle;

    document.getElementById("verifiedText").textContent = t.verified;

    document.getElementById("waText").textContent = t.whatsapp;
    document.getElementById("tgText").textContent = t.telegram;
    document.getElementById("tinderText").textContent = t.tinder;

    document.getElementById("feature1").textContent = t.feature1;
    document.getElementById("feature2").textContent = t.feature2;
    document.getElementById("feature3").textContent = t.feature3;

    document.getElementById("redirectMessage").textContent = t.message;

    document.getElementById("continueBtn").textContent = t.continue;
    document.getElementById("cancelBtn").textContent = t.cancel;

    document.getElementById("footerText").textContent = t.footer;
}

/* ===========================
   COUNTDOWN
=========================== */

let seconds = 3;

const countdown = document.getElementById("countdown");
const progress = document.getElementById("progressBar");

countdown.textContent = seconds;
progress.style.width = "100%";

let interval = setInterval(function(){

    seconds--;

    if(seconds >= 0){

        countdown.textContent = seconds;

        progress.style.width = (seconds / 3) * 100 + "%";

    }

    if(seconds <= 0){

        clearInterval(interval);

        countdown.textContent = "✓";

        progress.style.width = "0%";

        if(typeof translations !== "undefined"){

            document.getElementById("redirectMessage").textContent =
            translations[lang].ready;

        }

    }

},1000);

/* ===========================
   CONTINUE BUTTON
=========================== */

document.getElementById("continueBtn").addEventListener("click",function(){

    if(CONFIG.whatsapp !== ""){

        window.location.href = CONFIG.whatsapp;

    }

});

/* ===========================
   CANCEL BUTTON
=========================== */

document.getElementById("cancelBtn").addEventListener("click",function(){

   if(CONFIG.whatsapp !== ""){

       window.location.href = CONFIG.whatsapp;

    }

});

/* RANDOM PHOTO */

const totalPhoto = 5;

const random = Math.floor(Math.random() * totalPhoto) + 1;

document.getElementById("heroImage").src =
`assets/profile/${random}.jpg`;