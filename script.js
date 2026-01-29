const textInput = document.getElementById("textInput");
const wordCount = document.getElementById("wordCount");
const charCount = document.getElementById("charCount");
const charNoSpace = document.getElementById("charNoSpace");

textInput.addEventListener("input", () => {
    const text = textInput.value;

    // Characters
    charCount.textContent = text.length;

    // Characters without spaces
    charNoSpace.textContent = text.replace(/\s/g, "").length;

    // Words
    const words = text.trim().split(/\s+/).filter(word => word !== "");
    wordCount.textContent = words.length;
});
