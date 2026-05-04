const btn = document.getElementById("checkBtn");
const output = document.getElementById("output");

btn.addEventListener("click", () => {

    // Ask user for a word
    let word = prompt("Enter a word:");

    if (word === null || word.trim() === "") {
        output.textContent = "No word entered.";
        return;
    }

    word = word.trim();

    // Build reversed word using a while loop
    let reversed = "";
    let index = word.length - 1;

    while (index >= 0) {
        reversed += word[index];
        index--;
    }

    // Determine if palindrome
    let isPalindrome = word.toLowerCase() === reversed.toLowerCase();

    // Choose color class
    let colorClass = isPalindrome ? "green" : "red";

    // Build message
    let message = isPalindrome
        ? `"${word}" is a palindrome.`
        : `"${word}" is not a palindrome.`;

    // Output everything with neon color
    output.innerHTML = `
        Original Word: ${word}<br>
        Reversed Word: ${reversed}<br>
        <span class="${colorClass}">${message}</span>
    `;
});
