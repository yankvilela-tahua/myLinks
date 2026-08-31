//let nombre = "Yank Vilela";
//console.log(nombre);
//console.log("Hola, " + nombre + "!");
//console.log(typeof nombre);

//let edad = 50;
//console.log(edad);
//console.log("Eres mayor de edad.");
//console.log(typeof edad);

//let NombreUsuario = prompt("Digite su nombre de usuario:");
//console.log("Nombre de usuario: " + NombreUsuario);
//console.log(typeof NombreUsuario);

//let edadusuario = prompt("Digite su edad:");
//console.log("Edad:", edadusuario);
//console.log("tipo de dato:", typeof edadusuario);

//alert("alerta, ojo, pestaña")

//console.log(10+5);
//console.log("10"+5);
//console.log(1+"0"+5);
//console.log("0"+1+5);
//console.log("10"-"5");
//console.log("10"-5);
//console.log(10-"5");
//console.log("10"*"5");
//console.log("pp"-5);

//let NombreUsuario = prompt("Digite su nombre de usuario:");
//console.log("Nombre de usuario: " + NombreUsuario);
//console.log(typeof NombreUsuario);

//let edadusuario = prompt("Digite su edad:");
//console.log("Edad:", edadusuario);
//console.log("tipo de dato:", typeof edadusuario);

//const numerosecreto = Math.floor(Math.random() * 100) + 1;
//console.log("Número secreto:", numerosecreto);


//const numerosecreto = 67;
//console.log("(DEBUG) Número secreto:", numerosecreto);

//let intento = Number(prompt("Adivina el número secreto (entre 1 y 100):"));

//if (intento === numerosecreto) {
    //console.log("¡Felicidades! Has adivinado el número secreto.");
//} else {
    //console.log("Lo siento, no has adivinado el número secreto.");
//}

/*const numerosecreto = 67;
console.log("(DEBUG) Número secreto:", numerosecreto);

let intento = Number(prompt("Adivina el número secreto (entre 1 y 100):"));

if (intento === numerosecreto) {
    console.log("¡Felicidades! Has adivinado el número secreto.");
} else {
    console.log("Lo siento, no has adivinado el número secreto.");
}

let mensaje = intento === numerosecreto ? "¡Felicidades! Has adivinado el número secreto." : "Lo siento, no has adivinado el número secreto."
console.log(mensaje);*/


/*const numerosecreto = 67;
console.log("(DEBUG) Número secreto:", numerosecreto);

let intento = Number(prompt("Adivina el número secreto (entre 1 y 100):"));

if (intento === numerosecreto) {
    console.log("¡Felicidades! Has adivinado el número secreto.");
} else if (intento > numerosecreto) {
    console.log("El número que ingresaste es mayor al número secreto.")
} else {
    console.log("El número que ingresaste es menor al número secreto.")
}*/

/*const numerosecreto = 67;
console.log("(DEBUG) Número secreto:", numerosecreto);

let intento = Number(prompt("Adivina el número secreto:"));

if (isNaN(intento)) {
    alert("No es un número válido.")
} else if (intento > 100 || intento < 1) {
    alert("Por favor, ingresa un número entre 1 y 100.")
} else {
    if (intento === numerosecreto) {
        consoles.log("¡Felicidades! Has adivinado el número secreto.");
    } else if (intento > numerosecreto) {
        console.log("El número que ingresaste es mayor al número secreto.")
    } else {
        console.log("El número que ingresaste es menor al número secreto.")
    }
}*/

let edad = Number(prompt("¿Cuál es tu edad?"));

if (edad >= 18){
    alert ("Eres mayor de edad.");
    } else{
        alert ("No eres mayor de edad.");
}

let temperatura = Number(prompt("¿Qué temperatura hace hoy?"));

if (temperatura < 15) {
    alert ("Hace frio 🥶, abrigate por favor.");
} else if (temperatura <= 23) {
    alert ("Esta frequito el día!!!.");
} else {
    alert ("Hace calor 😥😥, ponte bloqueador y tomate un helado artika ");
}