//! Chapter # 10 to 11

//Question # 1 Start
// var cityName = prompt("Enter City Name").toLowerCase();
// if (cityName === "Karachi") {
//   alert("Welcome To the City Of Lights");
// } else {
//   alert("Enter Correct City Name");
// }
//Question # 1 End

//Question # 2 Start
// var gender = prompt("Enter your Gender");
// if (gender.toLocaleLowerCase() === "male") {
//   alert("Good Morning Sir!");
// } else if (gender.toLocaleLowerCase() === "female") {
//   alert("Good Morning Ma'am");
// }else{
//     alert("Type your Gender")
// }
//Question # 2 End

//Question # 3 Start
// var signalColor = prompt("Enter Signal Colour");
// if (signalColor.toLocaleLowerCase() === "red") {
//   alert("Must Stop");
// } else if (signalColor.toLocaleLowerCase() === "yellow") {
//   alert("Ready to Move");
// } else if (signalColor.toLocaleLowerCase() === "green") {
//   alert("Move Now");
// } else {
//   alert("Type correct Colour Name");
// }
//Question # 3 End

//Question # 4 Start
// var remainFuel = parseInt(prompt("Enter Remaining Fuel"));
// if(remainFuel <= 0.25){
//     alert("Please refill the fuel in your car")
// }else{
//     alert("Enjoy your drive")
// }
//Question # 4 End

//Question # 5 Start
// var a = 4;
// if (++a === 5){
// alert("given condition for variable a is true");
// }
// var b = 82;
// if (b++ === 83){
// alert("given condition for variable b is true");
// }
// var c = 12;
// if (c++ === 13){
// alert("condition 1 is true");
// }
// if (c === 13){
// alert("condition 2 is true");
// }
// if (++c < 14){
// alert("condition 3 is true");
// }
// if(c === 14){
// alert("condition 4 is true");
// }
// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost){
// alert("The cost equals");
// }
// if (true){
// alert("True");
// }
// if (false){
// alert("False");
// }
// if("car" < "cat"){
// alert("car is smaller than cat");
// }
//Question # 5 End

//Question # 6 Start
// var totalMarks = 300;
// var marksObt = parseInt(prompt("Enter your 3 subjects obtained marks"));
// var percentage = (marksObt / totalMarks) * 100;
// document.write(`Total Marks : ${totalMarks}<br>Marks Obtained : ${marksObt}<br>Percentage : ${Math.floor(percentage)} <br>`)
// if (percentage >= 80) {
//   document.write(`Grade :<b>A-one</b> <br>Remarks : <b>Excellent</b><br>`);
// } else if (percentage >= 70) {
//   document.write("Grade :<b>A</b> <br>Remarks : <b>Good</b>");
// } else if (percentage >= 60) {
//   document.write("Grade :<b>B</b> <br>Remarks : <b>You need to Improve</b>");
// }
// else if (percentage < 60) {
//   document.write("<b>Fail</b> <br>Remarks : <b>Sorry</b>");
// }
//Question # 6 End

//Question # 7 Start
// var secretNumber = 6;
// var guessNumber = parseInt(prompt("Enter Guess Number"));
// if(guessNumber === secretNumber){
//     alert("Bingo! Correct answer")
// }else if(guessNumber === ++secretNumber){
//     alert("Close enough to the correct answer")
// }else{
//     alert("Better Luck! \nNext Time")
// }
//Question # 7 End

//Question # 8 Start
// var numb = parseInt(prompt("Enter a Number"));
// if(numb % 3 === 0){
//     alert(`${numb} is divisible by 3`)
// }else{
//     alert(`${numb} is not divisible by 3`)
// }
//Question # 8 End

//Question # 9 Start
// var givenNumber = parseInt(prompt("Enter a Number"));
// if(givenNumber % 2 ===0 ){
//     alert(`${givenNumber} is Even Number`)
// }else{
//     alert(`${givenNumber} is odd Number`)
// }
//Question # 9 End

//Question # 10 Start
// var temperature = parseInt(prompt("Enter Temperature"));
// if(temperature >= 40){
//     alert("It is too hot outside.")
// }
// else if(temperature > 30){
//     alert("The Weather today is Normal.")
// }
// else if(temperature > 20){
//     alert("Today’s Weather is cool.")
// }
// else if(temperature > 10){
//     alert("OMG! Today’s weather is so Cool.")
// }
//Question # 10 End

//Question # 11 Start
// var num1 = parseInt(prompt("Enter first number"));
// var num2 = parseInt(prompt("Enter Second number"));
// var operation = prompt("Enter Operator ('+','-','*','/','%')");
// document.write(`Your first given number is : ${num1}<br>Your 2nd given number is : ${num2} <br>`)
// if(operation === "+"){
//     document.write(`The Sum of ${num1} and ${num2} is : ${num1 + num2}`);
// }else if(operation === "-"){
//     document.write(`The Subtraction of ${num1} and ${num2} is : ${num1 - num2}`);
// }else if(operation === "*"){
//     document.write(`The Multiplication of ${num1} and ${num2} is : ${num1 * num2}`);
// }else if(operation === "/"){
//     document.write(`The Division of ${num1} and ${num2} is : ${num1 / num2}`);
// }else if(operation === "%"){
//     document.write(`The Modulus of ${num1} and ${num2} is : ${num1 % num2}`);
// }else{
//     alert("Please Select Correct Operator and Only give number")
// }
//Question # 11 End

//! Chapter # 12 to 13

//Question # 01 Start
// var inp = prompt("Enter Character");
// if (inp >= "0" && inp <= "9") {
//   document.write(`<b>${inp}</b> is a Number`);
// } else if (inp >= "A" && inp <= "Z") {
//   document.write(`<b>${inp}</b> is a Uppercase Letter`);
// } else if (inp >= "a" && inp <= "z") {
//   document.write(`<b>${inp}</b> is a Lowercase Letter`);
// } else if (inp == "#" || inp == "*") {
//   document.write(`<b>${inp}</b> is neither a Number not a Letter`);
// }else{
//     alert("Invalid Input")
// }
//Question # 01 End

//Question # 02 Start
// var inp1 = parseInt(prompt("Enter first Integer"));
// var inp2 = parseInt(prompt("Enter Second Integer"));
// document.write(`your first integer is : ${inp1}<br>Your second Integer is : ${inp2}<br>`)
// if(inp1 === inp2){
//     document.write(`Your all Integers are Equal`)
// }else if(inp1 > inp2){
//     document.write(`${inp1} is greater than ${inp2}`)

// }else if(inp2 > inp1){
//     document.write(`${inp2} is greater than ${inp1}`)

// }else{
//     alert("Provide correct value")
// }
//Question # 02 End

//Question # 03 Start
// var numb = parseFloat(prompt("Enter a number"));
// if (numb === 0) {
//   document.write(`<b>${numb}</b> is Zero`);
// } else if (numb > 0) {
//   document.write(`<b>${numb}</b> is Positive`);
// }
// else if (numb < 0) {
//   document.write(`<b>${numb}</b> is Negative`);
// }else{
//     document.write(`Invalid Input`);
// }
//Question # 03 End

//Question # 04 Start
// var word = prompt("Enter a single Character").toLocaleLowerCase();

// if (word && word.length === 1) {
//   word = word.toLocaleLowerCase();
//   if (
//     word === "a" ||
//     word === "e" ||
//     word === "i" ||
//     word === "o" ||
//     word === "u"
//   ) {
//     document.write(`${word} is a vowel`);
//   } else {
//     document.write(`${word} is not a vowel`);
// }
// }else{
//     alert("Please enter single character")

// }
//Question # 04 End

//Question # 05 Start
// var savePass = "123456";
// var userPass = prompt("Enter Your password");
// if ((userPass == "" || userPass == null)) {
//   if (savePass === userPass) {
//     alert("Correct! The password you entered matches the original password");
//   } else {
//     alert("Incorrect password");
//   }
// } else {
//   alert("Please Enter your Password");
// }
//Question # 05 End

//Question # 06 Start
// var greeting;
// var hour = 13;
// if (hour < 18) {
//   greeting = "Good day";
//   alert(greeting);
// } else {
//   greeting = "Good evening";
//   alert(greeting);
// }
//Question # 06 End

//Question # 07 Start
// var time = parseFloat(
//   prompt("Enter Time in 24 hour format \n for example(1900 = 7pm)")
// );
// if (time >= 0 && time < 1200) {
//   alert("Good Morning");
// } else if (time >= 1200 && time < 1700) {
//   alert("Good Afternoon");
// }else if (time >= 1700 && time < 2100) {
//   alert("Good Evening");
// }else if (time >= 2100 && time <= 2359) {
//   alert("Good Night");
// }
//Question # 07 End
