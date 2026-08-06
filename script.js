// Select element by ID
const title = document.getElementById("title");
console.log(title.textContent);

// Select the first paragraph
const firstParagraph = document.querySelector(".text");
console.log(firstParagraph.textContent);

// Select all paragraphs
const paragraphs = document.querySelectorAll(".text");

paragraphs.forEach(function(paragraph, index) {
    console.log("Paragraph " + (index + 1) + ": " + paragraph.textContent);
});

// Select the button
const button = document.getElementById("btn");

// Select the image
const image = document.getElementById("image");
console.log(image.getAttribute("src"));
console.log(image.getAttribute("alt"));

// Make the button do something when clicked
button.addEventListener("click", function () {
    alert("Button clicked successfully!");

    console.log("Button was clicked!");
    console.log("Title:", title.textContent);
    console.log("Image source:", image.getAttribute("src"));
});