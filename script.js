function nextLevel(level){

    if(level === 2){

        const music =
        document.getElementById("music");

        music.play();

    }

    document.querySelectorAll('.level')
    .forEach(div => div.classList.add('hidden'));

    document.getElementById('level' + level)
    .classList.remove('hidden');

}

const reasons = [

"I LOVE U ❤️",
"YOU ARE MY LUCKY CHARM ❤️",
"NINTE SMILE ENIKISHTA ❤️",
"NINTE KANN ENIKISHTA ❤️",
"I FEEL SAFE WITH YOU ❤️",
"YOU MAKE MY DAYS BETTER ❤️",
"YOU MAKE ME SMILE ❤️",
"I LOVE OUR MEMORIES ❤️",
"I LOVE TALKING TO YOU ❤️",
"YOU ARE MY FAVOURITE PERSON ❤️",
"I AM GRATEFUL TO HAVE YOU ❤️",
"YOU MAKE LIFE BEAUTIFUL ❤️"

];

function showReason(){

const random =
reasons[Math.floor(Math.random()*reasons.length)];

document.getElementById('reason').innerText =
random;

}

function correct(){

document.getElementById('quizResult').innerHTML =
"✅ Correct!";

setTimeout(() => {

nextLevel(4);

},1000);

}

function wrong(){

document.getElementById('quizResult').innerHTML =
"❌ Try Again";

}

function typeLetter(){

const text =
"Happy Birthday My Love ❤️ Thank you for every smile, every laugh, every memory and every moment. You make my life brighter and happier. I am lucky to have you in my life. ❤️";

let i = 0;

document.getElementById("typedLetter").innerHTML = "";

const speed = setInterval(() => {

document.getElementById("typedLetter").innerHTML +=
text.charAt(i);

i++;

if(i >= text.length){

clearInterval(speed);

}

},50);

}

function checkPassword(){

const password =
document.getElementById("pass").value;

if(password === "14-02-2022"){

document.getElementById("letter")
.classList.remove("hidden");

typeLetter();

}else{

alert("Wrong Password ❤️");

}

}

function playMusic(){

document.getElementById("music").play();

}
function showSecret(){

document.getElementById("finalSecret").innerHTML =
"🔓 Accessing secret files...";

setTimeout(() => {

document.getElementById("finalSecret").innerHTML =
"📂 Memory 1 Loaded...";

},1000);

setTimeout(() => {

document.getElementById("finalSecret").innerHTML =
"📂 Memory 2 Loaded...";

},2000);

setTimeout(() => {

document.getElementById("finalSecret").innerHTML =
"❤️ Final Message Unlocked ❤️ <br><br> Ne orupad mari ippol njn paranja pole ente pazhaya cheuch pole express cheyyan,todangi nalloam sansarikan todangi,oru karyom illatha avoiding matti enik tanna promise ne athupole palich orikalum in veshamipikillan. thanku so much orikalum pazhepole avaletto ninak ne bayangara adipoliya ingane nikumbo so gratefull  <br>Happy Birthday Thakaree ❤️</br>";

},4000);

}
