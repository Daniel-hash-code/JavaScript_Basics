let heading = document.getElementById("heading");
heading.style.color = "blue";
heading.style.fontSize = "30px";

let message = document.getElementById("message");
message.style.color = "green";
message.style.fontSize = "20px";

let anotherParagraph = document.querySelector("#another-paragraph");
anotherParagraph.style.color = "red";
anotherParagraph.style.fontSize = "16px";

let students = ["Daniel", "James", "Mary", "John"];
let studentList = document.getElementById("student");
for (let name of students) {
    let listItem = document.createElement("li");
    listItem.textContent = name;
    studentList.appendChild(listItem);
}

function handleClick() {
    document.getElementById("events").textContent = "Button clicked!";
}
let button = document.getElementById("myButton");
button.addEventListener("click", function() {
    alert("Button clicked!");
});