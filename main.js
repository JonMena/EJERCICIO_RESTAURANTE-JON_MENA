import { cartaRestaurante } from './cartaMenu.js';
import { obtenerMensajeAleatorio, capitalizar } from './herramientas.js';

let menuElegido;
let nombreMenu;
let bucleHora = true;

// Bucle para pedir la hora y comprobar si el restaurante está abierto
while (bucleHora) {
    const preguntaHora = prompt(`
  Bienvenido al restaurante,\n¿A que hora desea complacernos con su visita?
  (Añada la hora en formato hh-mm)`);

    const formatoHora = moment(preguntaHora, "HH-mm");

    if (formatoHora.isValid()) {
        const horaEntera = formatoHora.hour();

        // Guardamos el menú correspondiente según la hora
        if (horaEntera >= 6 && horaEntera <= 12) {
            menuElegido = cartaRestaurante.desayuno;
            nombreMenu = "DESAYUNO";
            bucleHora = false;
        } else if (horaEntera > 12 && horaEntera <= 17) {
            menuElegido = cartaRestaurante.comida;
            nombreMenu = "COMIDA";
            bucleHora = false;
        } else if (horaEntera > 17 && horaEntera <= 23) {
            menuElegido = cartaRestaurante.cena;
            nombreMenu = "CENA";
            bucleHora = false;
        } else {
            alert("Lo sentimos mucho, el restaurante esta cerrado para esa hora.");
        }
    } else {
        alert("Por favor, introduzca un formato de hora válido (hh-mm).");
    }
}

// Mostramos la carta completa del menú asignado
let textoCarta = `--- MENÚ DE ${nombreMenu} --- \n\n`;
textoCarta += `PRIMEROS:\n- ${menuElegido.primeros[0].texto}\n- ${menuElegido.primeros[1].texto}\n- ${menuElegido.primeros[2].texto}\n\n`;
textoCarta += `SEGUNDOS:\n- ${menuElegido.segundos[0].texto}\n- ${menuElegido.segundos[1].texto}\n- ${menuElegido.segundos[2].texto}\n\n`;
textoCarta += `TERCEROS:\n- ${menuElegido.terceros[0].texto}\n- ${menuElegido.terceros[1].texto}\n- ${menuElegido.terceros[2].texto}\n`;
alert(textoCarta);

// Variables para guardar lo que vaya eligiendo el cliente
let PrimerPlatoElegido = "";
let SegundoPlatoElegido = "";
let TercerPlatoElegido = "";
let ExtraElegido = null;

// Elección del primer plato
let buclePrimeros = true;
while (buclePrimeros) {
    let textoCarta1 = `PRIMEROS:\n`;
    textoCarta1 += `- ${menuElegido.primeros[0].texto}: ${menuElegido.primeros[0].precio}€\n`;
    textoCarta1 += `- ${menuElegido.primeros[1].texto}: ${menuElegido.primeros[1].precio}€\n`;
    textoCarta1 += `- ${menuElegido.primeros[2].texto}: ${menuElegido.primeros[2].precio}€`;

    let elegirPrimerPlato = prompt(textoCarta1);
    if (elegirPrimerPlato === null) continue;
    const platoFormateado = capitalizar(elegirPrimerPlato.trim());

    if (platoFormateado === menuElegido.primeros[0].texto || platoFormateado === menuElegido.primeros[1].texto || platoFormateado === menuElegido.primeros[2].texto) {
        alert(obtenerMensajeAleatorio());
        PrimerPlatoElegido = platoFormateado;
        buclePrimeros = false;
    } else {
        alert("Esa opcion no se encuentra en la seleccion");
    }
}

// Elección del segundo plato
let bucleSegundos = true;
while (bucleSegundos) {
    let textoCarta2 = `SEGUNDOS:\n`;
    textoCarta2 += `- ${menuElegido.segundos[0].texto}: ${menuElegido.segundos[0].precio}€\n`;
    textoCarta2 += `- ${menuElegido.segundos[1].texto}: ${menuElegido.segundos[1].precio}€\n`;
    textoCarta2 += `- ${menuElegido.segundos[2].texto}: ${menuElegido.segundos[2].precio}€`;

    let elegirSegundoPlato = prompt(textoCarta2);
    if (elegirSegundoPlato === null) continue;
    const platoFormateado = capitalizar(elegirSegundoPlato.trim());

    if (platoFormateado === menuElegido.segundos[0].texto || platoFormateado === menuElegido.segundos[1].texto || platoFormateado === menuElegido.segundos[2].texto) {
        alert(obtenerMensajeAleatorio());
        SegundoPlatoElegido = platoFormateado;
        bucleSegundos = false;
    } else {
        alert("Esa opcion no se encuentra en la seleccion");
    }
}

// Elección del tercer plato
let bucleTerceros = true;
while (bucleTerceros) {
    let textoCarta3 = `POSTRE:\n`;
    textoCarta3 += `- ${menuElegido.terceros[0].texto}: ${menuElegido.terceros[0].precio}€\n`;
    textoCarta3 += `- ${menuElegido.terceros[1].texto}: ${menuElegido.terceros[1].precio}€\n`;
    textoCarta3 += `- ${menuElegido.terceros[2].texto}: ${menuElegido.terceros[2].precio}€`;

    let elegirTercerPlato = prompt(textoCarta3);
    if (elegirTercerPlato === null) continue;
    const platoFormateado = capitalizar(elegirTercerPlato.trim());

    if (platoFormateado === menuElegido.terceros[0].texto || platoFormateado === menuElegido.terceros[1].texto || platoFormateado === menuElegido.terceros[2].texto) {
        alert(obtenerMensajeAleatorio());
        TercerPlatoElegido = platoFormateado;
        bucleTerceros = false;
    } else {
        alert("Esa opcion no se encuentra en la seleccion");
    }
}

// Preguntamos si quiere añadir un extra
const quiereComplemento = confirm("¿Desea añadir un complemento o ración extra a su menú?");

if (quiereComplemento) {
    let bucleExtras = true;
    while (bucleExtras) {
        let textoAñadidos = `--- ELIGE TU COMPLEMENTO --- \n\n`;
        textoAñadidos += `- ${cartaRestaurante.añadidos[0].texto}: ${cartaRestaurante.añadidos[0].precio}€\n`;
        textoAñadidos += `- ${cartaRestaurante.añadidos[1].texto}: ${cartaRestaurante.añadidos[1].precio}€\n`;
        textoAñadidos += `- ${cartaRestaurante.añadidos[2].texto}: ${cartaRestaurante.añadidos[2].precio}€`;

        let elegirExtra = prompt(textoAñadidos);

        if (elegirExtra !== null) {
            const extraFormateado = capitalizar(elegirExtra.trim());

            if (extraFormateado === cartaRestaurante.añadidos[0].texto || extraFormateado === cartaRestaurante.añadidos[1].texto || extraFormateado === cartaRestaurante.añadidos[2].texto) {
                alert(obtenerMensajeAleatorio());
                ExtraElegido = extraFormateado;
                bucleExtras = false;
            } else {
                alert("Ese complemento no se encuentra en la seleccion");
            }
        } else {
            bucleExtras = false;
        }
    }
}

// Buscamos los precios de cada plato seleccionado para sumarlos
let precioPrimerPlato = 0;
for (let plato of menuElegido.primeros) {
    if (plato.texto === PrimerPlatoElegido) {
        precioPrimerPlato = plato.precio;
        break;
    }
}

let precioSegundoPlato = 0;
for (let plato of menuElegido.segundos) {
    if (plato.texto === SegundoPlatoElegido) {
        precioSegundoPlato = plato.precio;
        break;
    }
}

let precioTercerPlato = 0;
for (let plato of menuElegido.terceros) {
    if (plato.texto === TercerPlatoElegido) {
        precioTercerPlato = plato.precio;
        break;
    }
}

let precioExtra = 0;
if (ExtraElegido !== null) {
    for (let extra of cartaRestaurante.añadidos) {
        if (extra.texto === ExtraElegido) {
            precioExtra = extra.precio;
            break;
        }
    }
}

// Calculamos el coste total de la cuenta
let totalGastado = precioPrimerPlato + precioSegundoPlato + precioTercerPlato + precioExtra;

// Mostramos el desglose final de la factura
if (ExtraElegido !== null) {
    alert(`FACTURA:\n
  PRIMER PLATO: ${PrimerPlatoElegido} → ${precioPrimerPlato}€\n
  SEGUNDO PLATO: ${SegundoPlatoElegido} → ${precioSegundoPlato}€\n
  TERCER PLATO: ${TercerPlatoElegido} → ${precioTercerPlato}€\n
  COMPLEMENTO: ${ExtraElegido} → ${precioExtra}€\n
  El total es de: ${totalGastado.toFixed(2)}€`);
} else {
    alert(`FACTURA:\n
  PRIMER PLATO: ${PrimerPlatoElegido} → ${precioPrimerPlato}€\n
  SEGUNDO PLATO: ${SegundoPlatoElegido} → ${precioSegundoPlato}€\n
  TERCER PLATO: ${TercerPlatoElegido} → ${precioTercerPlato}€\n
  El total es de: ${totalGastado.toFixed(2)}€`);
}