const fullName: string = "Ajay Chaudhari";
console.log("Full Name:", fullName);

for (let i = 0; i < fullName.length; i++) {
    // Check if the current character is a space
    if (fullName[i] === ' ') {
        console.log("Space found at index:", i);
        // Print the character before the space
        console.log("Character before space:", fullName[i - 1]);
        // Print the character after the space
        console.log("Character after space:", fullName[i + 1]);
    }
}