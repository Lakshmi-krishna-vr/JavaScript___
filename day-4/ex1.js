function generateCard() {

    // Get values from input boxes
    let name = document.getElementById("name").value;
    let course = document.getElementById("course").value;
    let college = document.getElementById("college").value;

    // Check empty fields
    if (name === "" || course === "" || college === "") {
        alert("Please fill all fields");
        return;
    }

    // Print to console
    console.log("----- Student Card -----");
    console.log("Name :", name);
    console.log("Course :", course);
    console.log("College :", college);
    console.log("------------------------");

    // Create a new div (card)
    let card = document.createElement("div");

    // Apply CSS class
    card.className = "card";

    // Add content to the card
    card.innerHTML = `
        <h2>${name}</h2>
        <p><strong>Course:</strong> ${course}</p>
        <p><strong>College:</strong> ${college}</p>
    `;

    // Add card to webpage
    document.getElementById("cardContainer").appendChild(card);

    // Clear input fields
    document.getElementById("name").value = "";
    document.getElementById("course").value = "";
    document.getElementById("college").value = "";
}