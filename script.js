const input = document.getElementById("inputText");
const output = document.getElementById("outputText");
const button = document.getElementById("convertBtn");

function convertWord(word) {
  if (!word.trim()) return word;

  const letters = Array.from(word);
  if (letters.length === 1) return `च${letters[0]}`;

  const [first, ...rest] = letters;
  return `च${rest.join("")}${first}`;
}

function convertSentence(text) {
  return text
    .split(/(\s+)/)
    .map((token) => {
      if (/^\s+$/.test(token)) return token;
      return convertWord(token);
    })
    .join("");
}

button.addEventListener("click", () => {
  const raw = input.value.trim();
  output.value = raw ? convertSentence(raw) : "";
});

input.addEventListener("keydown", (event) => {
  if (event.ctrlKey && event.key === "Enter") {
    button.click();
  }
});
