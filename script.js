const esperar = (ms) => {
    return new Promise(function(resolve) {
        setTimeout(resolve, ms);
    });
}

async function iniciarJuego() {
    console.log("Welcome to the Number Guessing Game! I'm thinking of a number between 1 and 100.");

    const maxNumber = 100;
    let randomNumber = Math.floor(Math.random() * maxNumber) + 1;
    let intentos = 0;
    let dificultad = "";

    console.log("Please select the difficulty level:");
    console.log("1. Easy (10 chances)");
    console.log("2. Medium (5 chances)");
    console.log("3. Hard (3 chances)");

    await esperar(3000);
    let respuestaNumero = Number(prompt("Enter your choice:"));

    // Usamos isNaN() para atrapar letras o texto inválido
    while (isNaN(respuestaNumero) || respuestaNumero > 3 || respuestaNumero < 1) {
        console.log('You have to enter a number between 1 and 3!');
        await esperar(100);
        respuestaNumero = Number(prompt("Enter your choice:"));
    }
    
    if (respuestaNumero === 1) {
        dificultad = "Easy";
        intentos = 10;
    } else if (respuestaNumero === 2) {
        dificultad = "Medium";
        intentos = 5;
    } else if (respuestaNumero === 3) {
        dificultad = "Hard";
        intentos = 3;
    }

    console.log(`Great! You have selected the ${dificultad} difficulty level.`);
    console.log("Let's start the game!");

    let respuestaNumeroRandom = 0;
    let intentosRealizados = 0;

    while (respuestaNumeroRandom !== randomNumber && intentosRealizados < intentos) {
        await esperar(1000);
        respuestaNumeroRandom = Number(prompt("Enter your guess:"));
        
        while (isNaN(respuestaNumeroRandom) || respuestaNumeroRandom > 100 || respuestaNumeroRandom < 1) {
            console.log('You have to enter a number between 1 and 100!');
            await esperar(100);
            respuestaNumeroRandom = Number(prompt("Enter your guess:"));
        }
      
        intentosRealizados++;

        if (respuestaNumeroRandom < randomNumber) {
            console.log(`Incorrect! The number is greater than ${respuestaNumeroRandom}.`);
        } else if (respuestaNumeroRandom > randomNumber) {
            console.log(`Incorrect! The number is less than ${respuestaNumeroRandom}.`);
        }
    }

    if (respuestaNumeroRandom === randomNumber) {
        console.log(`Congratulations! You guessed the correct number in ${intentosRealizados} attempts.`);
    } else {
        console.log(`Sorry! You've lost after ${intentosRealizados} attempts. The number was ${randomNumber}.`);
    }

    // Preguntar y validar si quiere volver a jugar
    await esperar(1000);
    let jugarOtraVez = prompt("Do you want to play again? yes // no")?.toLowerCase(); // To lower case convierte la respuesta en minusculas

    while (jugarOtraVez !== "yes" && jugarOtraVez !== "no") {
        console.log("Please type 'yes' or 'no'.");
        await esperar(100);
        jugarOtraVez = prompt("Do you want to play again? yes // no")?.toLowerCase();
    }

    if (jugarOtraVez === "yes") {
        console.log('Perfect, new game started!');
        iniciarJuego(); // Vuelve a empezar desde cero
    } else {
        console.log('Goodbye! Thanks for playing.'); // Despedida
    }
}

iniciarJuego();
