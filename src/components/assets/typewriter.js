// typewriter.js

// Function to apply typewriter effect to headings
function typewriterEffect(element, text, delay) {
    let index = 0;
    const interval = setInterval(() => {
        if (index < text.length) {
            element.innerHTML += text.charAt(index);
            index++;
        } else {
            clearInterval(interval);
        }
    }, delay);
}

// Apply typewriter effect to headings when the page loads
document.addEventListener("DOMContentLoaded", () => {
    const headings = document.querySelectorAll("h1, h2, h3, h4, h5, h6");

    headings.forEach((heading) => {
        const text = heading.textContent;
        heading.textContent = ""; // Clear existing text
        typewriterEffect(heading, text, 200); // Adjust delay as needed
    });
});
