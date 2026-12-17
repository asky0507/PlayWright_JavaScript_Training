const fullName: string = "Ajay Chaudhari";
console.log("FullName:", fullName);

for (let i = 0; i < fullName.length; i++) {
  if (fullName[i] === " ") {
    console.log("Space found at index:", i);
    console.log("Character before space:", fullName[i - 1]);
    console.log("Character after space:", fullName[i + 1]);
  }
}