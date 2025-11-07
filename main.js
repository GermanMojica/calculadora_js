const pantalla = document.getElementById('resultado');
const botones = document.querySelectorAll('.boton');

let operacionActual = '';
let operacionAnterior = '';
let operacion = resultado;

function suma(a, b) {
    return a + b;
}

function resta(a, b) {
    return a - b;
}

function multiplicacion(a, b) {
    return a * b;
}

function division(a, b) {
    if (b === 0) {
        return 'Error';
    }
    return a / b;
}

function porcentaje(a, b) {
    return (a * b) / 100;
}

function calcular() {
    let resultado;
    const numeroAnterior = parseFloat(operacionAnterior);
    const numeroActual = parseFloat(operacionActual);
    if (isNaN(numeroAnterior) || isNaN(numeroActual)) {
        return;
    }
    switch (operacion) {
        case '+':
            resultado = suma(numeroAnterior, numeroActual);
            break;
        case '-':
            resultado = resta(numeroAnterior, numeroActual);
            break;
        case '*':
            resultado = multiplicacion(numeroAnterior, numeroActual);
            break;
        case '/':
            resultado = division(numeroAnterior, numeroActual);
            break;
        case '%':
            resultado = porcentaje(numeroAnterior, numeroActual);
            break;
        default:
            return;
    }
    operacionActual = resultado;
    operacionAnterior = '';
    operacion = undefined;
}

botones.forEach(boton => {
    boton.addEventListener('click', () => {
        if (boton.value === 'borrar') {
            operacionActual = '';
            operacionAnterior = '';
            operacion = undefined;
        } else if (boton.value === 'borrar-uno') {
            operacionActual = operacionActual.toString().slice(0, -1);
        } else if (boton.value === '=') {
            calcular();
        } else if (boton.classList.contains('operacion')) {
            if (operacionActual === '') {
                return;
            }
            if (operacionAnterior !== '') {
                calcular();
            }
            operacion = boton.value;
            operacionAnterior = operacionActual;
            operacionActual = '';
        } else {
            operacionActual = operacionActual.toString() + boton.value.toString();
        }
        pantalla.value = operacionActual;
    });
});
document.addEventListener('keydown', (event) => {
    const tecla = event.key;
    const boton = document.querySelector(`.boton[value='${tecla}']`);
    if (boton) {
        boton.click();
    }
});

