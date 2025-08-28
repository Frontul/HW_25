'use strict';
    
    
    // 1. Привітання
    let name = prompt("Введіть ваше ім'я:");
    alert("Привіт, " + name + "!");
    document.getElementById("greet").innerText = "Привіт, "+ name + "!";

    // 2. Вік
    const CURRENT_YEAR = 2025;
    let birthYear = prompt("Введіть ваш рік народження:");
    let age = CURRENT_YEAR - birthYear;
    alert("Ваш вік: " + age);
    document.getElementById("age").innerText = "Ваш вік: " + age;

    // 3. Периметр квадрата
    let side = prompt("Введіть довжину сторони квадрата:");
    let perimeter = side * 4;
    alert("Периметр квадрата: " + perimeter);
    document.getElementById("perimeter").innerText = perimeter;

    // 4. Площа кола
    let radius = prompt("Введіть радіус кола:");
    let circleArea = Math.PI * Math.pow(radius, 2);
    alert("Площа кола: " + circleArea.toFixed(2));
    document.getElementById("circle").innerText = circleArea.toFixed(2);

    // 5. Швидкість
    let distance = prompt("Введіть відстань між містами (км):");
    let time = prompt("За скільки годин хочете дістатися?");
    let speed = distance / time;
    alert("Необхідна швидкість: " + speed.toFixed(2) + " км/год");
    document.getElementById("speed").innerText = speed.toFixed(2) + " км/год";

    // 6. Конвертор валют
    const USD_TO_EUR = 0.92;
    let dollars = prompt("Введіть суму в доларах:");
    let euros = dollars * USD_TO_EUR;
    alert(dollars + " USD = " + euros.toFixed(2) + " EUR");
    document.getElementById("currency").innerText = euros.toFixed(2) + " EUR";