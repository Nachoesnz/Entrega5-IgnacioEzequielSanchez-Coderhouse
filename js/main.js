// Inicio //
class CuentaBancaria {
    constructor(numeroCuenta, titular, saldoInicial = 0, activa = true) {
        this.numeroCuenta = numeroCuenta;
        this.titular = titular;
        this.saldo = saldoInicial;
        this.activa = activa;
    }

    // Metodo n1
    depositar(monto) {
        if (monto > 0) {
            this.saldo += monto;
            return true;
        }
        return false;
    }

    // Metodo n2
    extraer(monto) {
        if (monto > 0 && monto <= this.saldo) {
            this.saldo -= monto;
            return true;
        }
        return false;
    }

    // Metodo n3
    transferir(monto, cuentaDestino) {
        if (this.extraer(monto)) {
            cuentaDestino.depositar(monto);
            return true;
        }
        return false;
    }

    // Metodo n4
    obtenerEstado() {
        const estado = this.activa ? "Activa" : "Bloqueada";
        return `Cuenta N°: ${this.numeroCuenta} | Titular: ${this.titular} | Saldo: $${this.saldo.toFixed(2)} | Estado: ${estado}`;
    }
}

// creacion de cuentas
let banco = [
    new CuentaBancaria(101, "Ignacio Ezequiel Sanchez", 150105, true),
    new CuentaBancaria(102, "Lionel Andres Messi Cuccittini", 181222, true),
    new CuentaBancaria(103, "Santiago Moreno Charpentier", 230981, true),
    new CuentaBancaria(13, "Jason", 0 ,false),
];


function mostrarTodasLasCuentas() {
    let mensaje = "LISTADO GENERAL DE CUENTAS:\n\n";
    for (const cuenta of banco) {
        mensaje += cuenta.obtenerEstado() + "\n";
    }
    alert(mensaje);
}

function buscarCuenta(numero) {
    for (const cuenta of banco) {
        if (cuenta.numeroCuenta === numero) {
            return cuenta;
        }
    }
    return null;
}

// menu del banco
function iniciarHomeBanking() {
    alert("Bienvenido al sistema de Home Banking.");
    let miCuenta = null;
    // Bucle para insistir hasta que encuentre una cuenta válida
    while (miCuenta === null) {
        let numeroIngresado = parseInt(prompt("Ingrese su numero de cuenta para operar (ej: 101, 102, 103):"));

        if (isNaN(numeroIngresado)) {
            alert("Por favor, ingrese un numero de cuenta valido.");
            continue;
        }

        miCuenta = buscarCuenta(numeroIngresado);

        if (!miCuenta) {
            alert("La cuenta N° " + numeroIngresado + " no existe en el sistema. Intente nuevamente.");
        }
    }
    let sesionActiva = true;
    while (sesionActiva) {
        let opcion = prompt(
            `Bienvenido/a ${miCuenta.titular}\n\n` +
            "Seleccione una operacion:\n" +
            "1 - Consultar estado de cuenta\n" +
            "2 - Ingresar dinero (Depositar)\n" +
            "3 - Retirar dinero (Extraer)\n" +
            "4 - Realizar una transferencia\n" +
            "5 - Ver todas las cuentas del sistema\n" +
            "6 - Salir"
        );
        switch (opcion) {
            case "1":
                alert(miCuenta.obtenerEstado());
                break;
            case "2": {
                let montoDeposito = parseFloat(prompt("Ingrese el monto a depositar:"));
                if (!isNaN(montoDeposito) && miCuenta.depositar(montoDeposito)) {
                    alert(`Deposito exitoso. Nuevo saldo: $${miCuenta.saldo.toFixed(2)}`);
                } else {
                    alert("Monto invalido para el deposito.");
                }
                break;
            }
            case "3": {
                let montoExtraccion = parseFloat(prompt(`Saldo disponible: $${miCuenta.saldo}\nIngrese monto a retirar:`));
                if (!isNaN(montoExtraccion) && miCuenta.extraer(montoExtraccion)) {
                    alert(`Extraccion realizada. Saldo restante: $${miCuenta.saldo.toFixed(2)}`);
                } else {
                    alert("Fondos insuficientes o monto incorrecto.");
                }
                break;
            }
            case "4": {
                let cuentaDestinoNum = parseInt(prompt("Ingrese el número de cuenta destino:"));
                
                if (cuentaDestinoNum === miCuenta.numeroCuenta) {
                    alert("No puedes transferirte a la misma cuenta.");
                    break;
                }
                let cuentaDestino = buscarCuenta(cuentaDestinoNum);
                if (!cuentaDestino) {
                    alert("La cuenta destino no existe.");
                    break;
                }
                let montoTransferir = parseFloat(prompt(`Saldo disponible: $${miCuenta.saldo}\nIngrese monto a transferir a ${cuentaDestino.titular}:`));
                if (!isNaN(montoTransferir) && miCuenta.transferir(montoTransferir, cuentaDestino)) {
                    alert(`Transferencia exitosa enviada a ${cuentaDestino.titular}.\nTu saldo actual: $${miCuenta.saldo.toFixed(2)}`);
                } else {
                    alert("Error en la transferencia: Saldo insuficiente o monto invalido.");
                }
                break;
            }
            case "5":
                mostrarTodasLasCuentas();
                break;
            case "6":
                alert("Sesion finalizada. Gracias por utilizar nuestros servicios.");
                sesionActiva = false;
                break;
            default:
                alert("Opcion no reconocida. Seleccione del 1 al 6.");
                break;
        }
    }
}

// programa
iniciarHomeBanking();