// Typing effect for first span
const texts = [
  "Aspiring in Culinary",
  "Passionate about Customer Service",
  "Focused on Restaurant Management"
];
let count = 0;
let index = 0;
let currentText = '';
let letter = '';

const typingElement = document.querySelector(".typing");
// apply styles in JS
typingElement.style.fontWeight = "700";
typingElement.style.color = "#ff7272ff";

(function type() {
  if (count === texts.length) {
    count = 0;
  }
  currentText = texts[count];
  letter = currentText.slice(0, ++index);

  typingElement.textContent = letter;

  if (letter.length === currentText.length) {
    count++;
    index = 0;
    setTimeout(type, 1200); // pause before next phrase
  } else {
    setTimeout(type, 120); // typing speed
  }
})();


// Typing effect for second span (typing-2)
const texts2 = [
  "Aspiring in Culinary",
  "Passionate about Customer Service",
  "Focused on Restaurant Management"
];
let count2 = 0;
let index2 = 0;
let currentText2 = '';
let letter2 = '';

const typingElement2 = document.querySelector(".typing-2");
// apply crimson style in JS
typingElement2.style.fontWeight = "700";
typingElement2.style.color = "crimson";

(function type2() {
  if (count2 === texts2.length) {
    count2 = 0;
  }
  currentText2 = texts2[count2];
  letter2 = currentText2.slice(0, ++index2);

  typingElement2.textContent = letter2;

  if (letter2.length === currentText2.length) {
    count2++;
    index2 = 0;
    setTimeout(type2, 1200); // pause before next phrase
  } else {
    setTimeout(type2, 120); // typing speed
  }
})();
