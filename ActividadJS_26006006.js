// Algoritmo signo zodiacal
// Solicita y captura dia y mes
let mes = parseInt(prompt('Ingrese el número de su mes de nacimiento (1-12):'));
let day = parseInt(prompt('Ingrese el día de su nacimiento:'));
let signoZodiacal = '';

// Valida la entrada correcta mes y dia
if (isNaN(mes) || isNaN(day) || mes < 1 || mes > 12 || day < 1 || day > 31) {
  signoZodiacal = 'Datos ingresados no válidos.';
} else {
  // Estructura switch para los meses
  switch (mes) {
    case 1: // Enero
      signoZodiacal = day <= 20 ? 'Capricornio' : 'Acuario';
      break;
    case 2: // Febrero
      signoZodiacal = day <= 20 ? 'Capricornio' : 'Acuario';
      signoZodiacal = day <= 20 ? 'Capricornio' : 'Acuario';
      signoZodiacal = day <= 19 ? 'Acuario' : 'Piscis';
      break;
    case 3: // Marzo
      signoZodiacal = day <= 20 ? 'Piscis' : 'Aries';
      break;
    case 4: // Abril
      signoZodiacal = day <= 20 ? 'Aries' : 'Tauro';
      break;
    case 5: // Mayo
      signoZodiacal = day <= 21 ? 'Tauro' : 'Géminis';
      break;
    case 6: // Junio
      signoZodiacal = day <= 21 ? 'Géminis' : 'Cáncer';
      break;
    case 7: // Julio
      signoZodiacal = day <= 22 ? 'Cáncer' : 'Leo';
      break;
    case 8: // Agosto
      signoZodiacal = day <= 23 ? 'Leo' : 'Virgo';
      break;
    case 9: // Septiembre
      signoZodiacal = day <= 23 ? 'Virgo' : 'Libra';
      break;
    case 10: // Octubre
      signoZodiacal = day <= 23 ? 'Libra' : 'Escorpio';
      break;
    case 11: // Noviembre
      signoZodiacal = day <= 22 ? 'Escorpio' : 'Sagitario';
      break;
    case 12: // Diciembre
      signoZodiacal = day <= 21 ? 'Sagitario' : 'Capricornio';
      break;
  }
}
// Muestra el resultado
alert(
  'mes= ' +
    mes +
    ' | dia = ' +
    day +
    '\nSu signo zodiacal es: ' +
    signoZodiacal,
);