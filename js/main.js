    let outputMin = "";
    let outputNorm = "";
    let outputMax = "";

    // Мінімум
    let sum = (0.1 * 10 + 0.2 * 10) / 10;
    outputMin += "0.1 + 0.2 = " + sum + "<br>";

    let str = "1";
    let num = 2;
    let result = Number(str) + num;
    outputMin += '"1" + 2 = ' + result + "<br>";

    let flashSizeGb = prompt("Вкажіть обсяг флешки в ГБ:");
    let flashSizeMb = flashSizeGb * 1024;
    let fileSize = 820;
    let filesCount = Math.floor(flashSizeMb / fileSize);
    outputMin += "Файлів на флешці: " + filesCount + "<br>";
    document.getElementById("min").innerHTML = outputMin;

    // Норма
    let money = prompt("Вкажіть суму грошей у гаманці:");
    let price = prompt("Вкажіть ціну шоколадки:");
    let chocolates = Math.floor(money / price);
    let change = money % price;
    outputNorm += "Шоколадок можна купити: " + chocolates + "<br>";
    outputNorm += "Здача: " + change + "<br>";

    let number = prompt("Введіть тризначне число:");
    let reversed = number % 10 * 100 + Math.floor(number / 10) % 10 * 10 + Math.floor(number / 100);
    outputNorm += "Число задом наперед: " + reversed + "<br>";
    document.getElementById("norm").innerHTML = outputNorm;

    // Максимум
    let deposit = prompt("Введіть суму вкладу в грн:");
    const rate = 0.05;
    let months = 2;
    let interest = deposit * rate * (months / 12);
    outputMax += "Нараховані відсотки: " + interest.toFixed(2) + "<br>";

    outputMax += "2 && 0 && 3 = " + (2 && 0 && 3) + "<br>";
    outputMax += "2 || 0 || 3 = " + (2 || 0 || 3) + "<br>";
    outputMax += "2 && 0 || 3 = " + (2 && 0 || 3) + "<br>";

    document.getElementById("max").innerHTML = outputMax;