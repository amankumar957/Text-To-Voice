// Create a new SpeechSynthesisUtterance object
// This object will store the text that the browser will speak

let speech = new SpeechSynthesisUtterance();

// Create an empty array to store all available voices
let voices = [];

// Select the <select> dropdown from the HTML page
let voiceSelect = document.querySelector("select");

// This function runs when browser finishes loading speech voices
window.speechSynthesis.onvoiceschanged = () => {
  // Get all available voices from the browser
  // Store them inside the voices array
  voices = window.speechSynthesis.getVoices();

  // Set the first voice as default voice
  speech.voice = voices[0];

  // Loop through each voice one by one
  voices.forEach(
    // Create a new option in the dropdown
    // voice.name → text shown to user
    // i → value of the option
    (voice, i) => (voiceSelect.options[i] = new Option(voice.name, i))
  );
};

voiceSelect.addEventListener("change", () => {
  speech.voice = voices[voiceSelect.value];
});

// Select the button element from the page
// Add a click event listener to the button
document.querySelector("button").addEventListener("click", () => {
  // Get the text entered by the user in the textarea
  // Store that text inside the speech object
  speech.text = document.querySelector("textarea").value;

  // Tell the browser to speak the text stored in the speech object
  // The browser converts text into voice and reads it aloud
  window.speechSynthesis.speak(speech);
});
