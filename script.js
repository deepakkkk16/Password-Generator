
const password = document.getElementById("password");
const length = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const message = document.getElementById("message");

// Update password length
length.addEventListener("input", function () {
    lengthValue.textContent = length.value;
});

// Generate password
generateBtn.addEventListener("click", function () {

    const lower = "abcdefghijklmnopqrstuvwxyz";
    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const nums = "0123456789";
    const symbols = "!@#$%^&*()_+-=";

    let characters = "";
    let selectedSets = [];

    if (document.getElementById("lowercase").checked) {
        characters += lower;
        selectedSets.push(lower);
    }

    if (document.getElementById("uppercase").checked) {
        characters += upper;
        selectedSets.push(upper);
    }

    if (document.getElementById("numbers").checked) {
        characters += nums;
        selectedSets.push(nums);
    }

    if (document.getElementById("symbols").checked) {
        characters += symbols;
        selectedSets.push(symbols);
    }

    if (characters === "") {
        message.textContent = "Please select at least one option!";
        password.value = "";
        return;
    }

    const passwordLength = Number(length.value);
    const result = [];

    // Ensure one character from each selected category
    for (const set of selectedSets) {
        result.push(set[crypto.getRandomValues(
            new Uint32Array(1)
        )[0] % set.length]);
    }

    // Fill remaining positions
    while (result.length < passwordLength) {
        const randomNumber = crypto.getRandomValues(
            new Uint32Array(1)
        )[0];

        // Avoid modulo bias
        const limit = Math.floor(4294967296 / characters.length)
                    * characters.length;

        if (randomNumber >= limit) continue;

        result.push(characters[randomNumber % characters.length]);
    }

    // Shuffle the characters
    for (let i = result.length - 1; i > 0; i--) {
        const randomNumber = crypto.getRandomValues(
            new Uint32Array(1)
        )[0];

        const j = randomNumber % (i + 1);

        [result[i], result[j]] = [result[j], result[i]];
    }

    password.value = result.join("");
    message.textContent = "Password generated successfully!";
});

// Copy password
copyBtn.addEventListener("click", async function () {

    if (!password.value) {
        message.textContent = "Generate a password first!";
        return;
    }

    try {
        await navigator.clipboard.writeText(password.value);
        message.textContent = "Password copied successfully!";
    } catch (error) {
        message.textContent = "Clipboard access unavailable. Use HTTPS or localhost.";
    }
});
