// constante que genera numeros aleatorios
const numeroComputadora = Math.floor(Math.random() * 9) + 1;

let respuesta = '';
let jugarOtraVez = false;

// inicio ciclo do para repetir el programa
do {
  let esValido = false;
  let numeroUsuario = 0;

  while (!esValido) {
    // Valida que el numero se encuentre en rango con un ciclo While
    numeroUsuario = parseInt(prompt('Ingrese un número entre 1 y 9:'));
    if (numeroUsuario >= 1 && numeroUsuario <= 9) {
      esValido = true;
    } else {
      alert('Número inválido. Intente nuevamente.');
    }
  }

  // Adivinar si es mayor, menor o igual
  let adivinanza = prompt(
    '¿Su número es Mayor, Menor o Igual al de la computadora?',
  ).toLowerCase();
  let resultadoAdivinanza = '';

  if (numeroUsuario > numeroComputadora) {
    resultadoAdivinanza = 'mayor';
  } else if (numeroUsuario < numeroComputadora) {
    resultadoAdivinanza = 'menor';
  } else {
    resultadoAdivinanza = 'igual';
  }

  //Muestra los resultados
  let acertado = adivinanza === resultadoAdivinanza;
  let mensajeResultado =
    `La computadora eligió ${numeroComputadora}, usted eligió ${numeroUsuario}. ` +
    `Su elección es ${resultadoAdivinanza}. ` +
    (acertado ? '¡Ha adivinado!' : 'No ha adivinado.');
  alert(mensajeResultado);
 
  // Pregunta al usuario si quiere jugar de nuevo

  let respuesta = prompt('¿Quiere jugar otra vez? (SI/NO)').toUpperCase();
  if (respuesta !== 'SI') {
    jugarOtraVez = true;
    alert('Nombre: Wiliam Baudilio Garcia - Carnet: 26006006');
  }
} while (jugarOtraVez == false);
