document.getElementById("submit-btn").addEventListener("click", function () {
    const name1 = document.getElementById("name1").value.toLowerCase().replace(/\s+/g, "");
    const name2 = document.getElementById("name2").value.toLowerCase().replace(/\s+/g, "");

    if (!name1 || !name2) {
        alert("Please enter both names!");
        return;
    }

    const flamesResult = calculateFlames(name1, name2);
    document.getElementById("result-container").innerHTML = `Your result is: <strong>${flamesResult}</strong>`;
});

function calculateFlames(name1, name2) {
    // Remove common letters
    let name1Arr = name1.split("");
    let name2Arr = name2.split("");

    name1Arr.forEach((char, index) => {
        const matchIndex = name2Arr.indexOf(char);
        if (matchIndex !== -1) {
            // Remove matching character from both arrays
            name1Arr[index] = "";
            name2Arr[matchIndex] = "";
        }
    });

    // Calculate the remaining character count
    const remainingCount = name1Arr.join("").length + name2Arr.join("").length;

    if (remainingCount === 0) return "No compatibility!";

    // Define FLAMES sequence
    let flames = ["Friendship", "Love", "Affection", "Marriage", "Enemy", "Sibling"];

    // Use the remaining count to determine the result
    let index = 0;
    while (flames.length > 1) {
        index = (index + remainingCount - 1) % flames.length;
        flames.splice(index, 1); // Remove the selected letter
    }

    return flames[0]; // Return the last remaining relationship
}
