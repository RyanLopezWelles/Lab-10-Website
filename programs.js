<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>JavaScript Exercises</title>
</head>
<body>
  <h1>JavaScript Exercises Output</h1>

  <script>

    document.write("<h3>1. Three Continents</h3>");
    document.write("North America<br>");
    document.write("Africa<br>");
    document.write("Asia<br><br>");

   
    document.write("<h3>2. The Four Seasons</h3>");
    let spring = "Spring";
    let summer = "Summer";
    let fall = "Fall";
    let winter = "Winter";

    document.write(spring + "<br>");
    document.write(summer + "<br>");
    document.write(fall + "<br>");
    document.write(winter + "<br><br>");


    document.write("<h3>3. Favorite Class</h3>");
    let favoriteClass = prompt("What is your favorite class?");
    document.write("Your favorite class is " + favoriteClass + "<br><br>");


    document.write("<h3>4. Name and Age</h3>");
    let firstName = prompt("Enter your first name:");
    let age = prompt("Enter your age:");

    document.write("Your name is " + firstName + "<br>");
    document.write("Your age is " + age + "<br><br>");


    document.write("<h3>5. Math with Two Integers</h3>");
    let num1 = parseInt(prompt("Enter the first integer:"));
    let num2 = parseInt(prompt("Enter the second integer:"));

    let sum = num1 + num2;
    let difference = num1 - num2;
    let product = num1 * num2;
    let average = (num1 + num2) / 2;

    document.write("Sum: " + sum + "<br>");
    document.write("Difference: " + difference + "<br>");
    document.write("Product: " + product + "<br>");
    document.write("Average: " + average + "<br>");
  </script>
</body>
</html>