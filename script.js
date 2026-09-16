/*constantes*/
//const contador = document.getElementById("contador");
const inputIntento = document.getElementById("inputIntento");
const btnAdivinar = document.getElementById("btnAdivinar");
const mensaje = document.getElementById("mensaje");
const contador = document.getElementById("contador");
const historial = document.getElementById("historial");
const btnReiniciar = document.getElementById("btnReiniciar");
const tarjeta = document.getElementById("game-card");

function mostrarMensaje(texto, color) {/*función para mostrar un mensaje en el elemento con id "mensaje"*/
    mensaje.textContent = texto;
    mensaje.style.color = color;
}

function obtenerPista(intento, secreto) {
    /*función para obtener una pista del número secreto*/
    let diferencia = Math.abs(intento - secreto);

    if (diferencia <= 5) {
        return "😁¡Estas muy cerca!";
    } else if (diferencia <= 15) {
        return "🥵Caliente!!";
    } else if (diferencia <= 30) {
        return "😥 Tibio!!"; 
    } else {
        return "🥶Frio!";
    }
}

/*declarar variables*/
let numeroSecreto = Math.floor(Math.random() * 100) +1;
let intentos = 0;
let historialIntentos = [];

const max_intentos = 10; /*definir el número máximo de intentos*/

/*crear funciones*/
function verificarIntento() {
    let valor = Number(inputIntento.value);/*guardar el valor del input en una variable*/

    if (isNaN(valor) || valor<1 || valor>100) {/*verificar si el valor es un número válido entre 1 y 100*/
        mostrarMensaje("Por favor, ingresa un número válido entre 1 y 100.", "orange");
        return;/*si no es válido, mostrar un mensaje y salir de la función*/
    }

    intentos++; /*incrementar el contador de intentos*/
    contador.textContent = "Intentos: " + intentos +"/10";
        
    historialIntentos.push(valor);/*agregar el intento al historial*/
    historial.textContent = "Historial: " + historialIntentos.join(', '); /*mostrar el historial de intentos*/

    if (valor === numeroSecreto) {
        mostrarMensaje("¡Felicidades! Adivinaste el número " + numeroSecreto, "#00ff88");
        btnAdivinar.disabled = true;/*deshabilitar el botón de adivinar*/
        btnReiniciar.style.display = "inline-block";

    } else {
        let pista = obtenerPista(valor, numeroSecreto);
        let direccion = valor > numeroSecreto ? '⬆️El número secreto es muy alto, ' : "⬇️El número secreto es muy bajo,";
        mostrarMensaje(`${direccion} ${pista}`, valor > numeroSecreto ? "red" : "#4ecdc4");
    }

    if (intentos >= max_intentos) {
        mostrarMensaje("💀⚰️¡Game Over! No lograste adivinar el número.", "red");
       
        btnAdivinar.disabled = true;
        inputIntento.disabled = true;/*deshabilitar el input*/
        btnReiniciar.style.display = "inline-block";
    }

    inputIntento.value = "";/*limpiar el input*/
    inputIntento.focus();/*poner el foco en el input*/

}

function reiniciarJuego() {
    numeroSecreto = Math.floor(Math.random() * 100) +1;
    intentos = 0;
    let historialIntentos = [];

    contador.textContent = "Intentos: 0";
    historial.textContent = "Historial: ";
    mostrarMensaje("🕹️🎮Juego reiniciado. ¡Adivina el número!", "#e94550")

    btnAdivinar.disabled = false;/*habilitar el botón de adivinar*/
    btnReiniciar.style.display = "none"/*ocultar el botón de reiniciar*/
    inputIntento.value = "";/*limpiar el input*/
    inputIntento.focus();/*poner el foco en el input*/

    tarjeta.style.borderColor = "rgba(97, 65, 68, 0.5)";/*cambiar el color del borde de la tarjeta*/
    tarjeta.style.boxShadow = "0 8px 32px rgba(39, 17, 19, 0.5)";/*cambiar el color de la sombra de la tarjeta*/

}

 btnAdivinar.addEventListener("click", verificarIntento);/*agregar un evento al botón para que llame a la función verificarIntento cuando se haga clic*/
 btnReiniciar.addEventListener("click", reiniciarJuego);/*agregar un evento al botón para que llame a la función reiniciarJuego cuando se haga clic*/
 inputIntento.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        verificarIntento();/*agregar un evento al input para que llame a la función verificarIntento cuando se presione la tecla Enter*/
    }
 }
);

