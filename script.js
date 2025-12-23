const photos = [
    "foto1.jpeg",
    "foto2.jpeg",
    "foto3.jpeg",
    "foto4.jpeg",
    "foto5.jpeg"
];

let index = 0;
let started = false;

function basla() {
    const music = document.getElementById("music");
    const photo = document.getElementById("photo");
    const text = document.getElementById("text");

   
    if (!started) {
        music.volume = 0.7;
        music.play().catch(() => {});
        started = true;
    }

   
    photo.style.display = "block";
    photo.src = photos[index];

    
    efekt("💙");
    efekt("👑");
    efekt("✌️");

    index++;

 
    if (index < photos.length) {
        setTimeout(basla, 3000);
    } 
   
    else {
        setTimeout(() => {
          
            text.innerText = "İYİKİ VARSIN KARDEŞİM..";
        }, 3000);
    }
}

function efekt(icon) {
    for (let i = 0; i < 15; i++) {
        const el = document.createElement("div");
        el.className = "effect";
        el.innerText = icon;
        el.style.left = Math.random() * 100 + "vw";
        el.style.top = "-20px";
        document.body.appendChild(el);

        setTimeout(() => {
            el.remove();
        }, 4000);
    }
}
