// ===== Sound file for every keyboard letter =====
// The letter is also the first class of each button in the HTML (for example "w lion animal")
var sounds = {
  w: "sounds/lion.wav",
  a: "sounds/zebra.wav",
  s: "sounds/girrafe.mp3",
  d: "sounds/birds.wav",
  j: "sounds/dog.wav",
  k: "sounds/cat.wav",
  l: "sounds/shark.mp3"
};


// ===== Background music =====
var backgroundMusic = new Audio("sounds/background.mp3");
backgroundMusic.loop = true;     // start again when it ends
backgroundMusic.volume = 0.3;    // quieter than the animals

// Tries to play the background music.
// Browsers block sound before the user clicks or presses a key,
// so if it is blocked we try again on the first click / key press.
function startBackgroundMusic() {
  backgroundMusic.play().catch(function () {
    document.addEventListener("click", startBackgroundMusic, { once: true });
    document.addEventListener("keydown", startBackgroundMusic, { once: true });
  });
}

// Start the music when the page finishes loading
window.addEventListener("load", startBackgroundMusic);


// ===== Play the sound of one animal =====
// Remembers the animal sound that is playing right now (null = nothing is playing)
var currentSound = null;

function playSound(letter) {
  var path = sounds[letter];

  // a key that does not belong to any animal - do nothing
  if (path === undefined) {
    return;
  }

  // stop the previous animal sound, so two sounds never play together
  // (the background music is a different Audio, so it keeps playing)
  if (currentSound !== null) {
    currentSound.pause();
    currentSound.currentTime = 0;
  }

  currentSound = new Audio(path);
  currentSound.play();
  buttonAnimation(letter);
}


// ===== Highlight the picture while it is pressed =====
function buttonAnimation(letter) {
  var picture = document.querySelector("." + letter + ".animal");
  picture.classList.add("pressed");

  // remove the highlight after 200 milliseconds
  setTimeout(function () {
    picture.classList.remove("pressed");
  }, 200);
}


// ===== Mouse clicks: on the pictures and on the name buttons =====
var allButtons = document.querySelectorAll("button");

for (var i = 0; i < allButtons.length; i++) {
  allButtons[i].addEventListener("click", function () {
    var letter = this.classList[0];   // the first class is the letter
    playSound(letter);
  });
}


// ===== Keyboard =====
document.addEventListener("keydown", function (event) {
  // holding a key down repeats the event - play only once
  if (event.repeat) {
    return;
  }

  // ***** Element we did not learn in class: event.code *****
  // event.code gives the PHYSICAL key that was pressed, for example "KeyW".
  // Unlike event.key, it does not change with the keyboard language (Hebrew / English)
  // or with Caps Lock, so the sounds work even when the keyboard is set to Hebrew.
  var code = event.code;

  if (code.startsWith("Key")) {
    var letter = code.slice(3).toLowerCase();   // "KeyW" -> "w"
    playSound(letter);
  }
});
