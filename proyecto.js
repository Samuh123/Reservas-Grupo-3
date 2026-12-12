const readline = require("readline");

const HORA_APERTURA = 8;
const HORA_CIERRE = 22;
const INICIO_NOCTURNO = 18;
const RECARGO_NOCTURNO = 0.3;

const canchas = [
  { nombre: "Cancha 1", tipo: "fútbol", precioPorHora: 90 },
  { nombre: "Cancha 2", tipo: "vóley", precioPorHora: 60 },
  { nombre: "Cancha 3", tipo: "básquet", precioPorHora: 70 }
];

const pedidos = [
  { cliente: "Ana Quispe", cancha: "Cancha 1", horaInicio: 8, horas: 2 },
  { cliente: "Jorge Núñez", cancha: "Cancha 2", horaInicio: 7, horas: 2 },
  { cliente: "Luis Medina", cancha: "Cancha 1", horaInicio: 9, horas: 1 },
  { cliente: "Sofía Lara", cancha: "Cancha 2", horaInicio: 10, horas: 2 },
  { cliente: "Keiko Tanaka", cancha: "Cancha 1", horaInicio: 10, horas: 1 },
  { cliente: "Mario Flores", cancha: "Cancha 4", horaInicio: 10, horas: 1 },
  { cliente: "Diego Paredes", cancha: "Cancha 2", horaInicio: 12, horas: 0 },
  { cliente: "Elena Castro", cancha: "Cancha 3", horaInicio: 16, horas: 2 },
  { cliente: "Carla Rojas", cancha: "Cancha 1", horaInicio: 17, horas: 2 },
  { cliente: "Rosa Benites", cancha: "Cancha 2", horaInicio: 18, horas: 3 },
  { cliente: "Nadia Soto", cancha: "Cancha 3", horaInicio: 18, horas: 1 },
  { cliente: "Pedro Salas", cancha: "Cancha 1", horaInicio: 19, horas: 2 },
  { cliente: "Hugo Vargas", cancha: "Cancha 2", horaInicio: 20, horas: 1 },
  { cliente: "Marta Ríos", cancha: "Cancha 1", horaInicio: 21, horas: 2 }
];

function buscarCancha(nombre) {
  for (const cancha of canchas) {
    if (cancha.nombre === nombre) return cancha;
  }
  return null;
}

function hora(valor) {
  return `${valor}:00`;
}

function horario(inicio, horas) {
  return `${hora(inicio)} a ${hora(inicio + horas)}`;
}

function soles(monto) {
  return `S/ ${monto.toFixed(2)}`;
}

function calcularPrecio(cancha, horaInicio, horas) {
  let total = 0;
  for (let h = horaInicio; h < horaInicio + horas; h++) {
    if (h >= INICIO_NOCTURNO) {
      total += cancha.precioPorHora * (1 + RECARGO_NOCTURNO);
    } else {
      total += cancha.precioPorHora;
    }
  }
  return total;
}

function motivoDeRechazo(reserva) {
  const cancha = buscarCancha(reserva.cancha);
  const fin = reserva.horaInicio + reserva.horas;

  if (!cancha) return `la cancha "${reserva.cancha}" no existe`;
  if (reserva.horas <= 0) return "las horas deben ser mayores que cero";
  if (reserva.horaInicio < HORA_APERTURA) return `no puede empezar antes de las ${hora(HORA_APERTURA)}`;
  if (fin > HORA_CIERRE) return `termina ${hora(fin)} y el complejo cierra a las ${hora(HORA_CIERRE)}`;
  return "";
}

function validarReserva(reserva) {
  return motivoDeRechazo(reserva) === "";
}


function hayCruce(reservaA, reservaB) {
  if (reservaA.cancha !== reservaB.cancha) return false;
  const finA = reservaA.horaInicio + reservaA.horas;
  const finB = reservaB.horaInicio + reservaB.horas;
  return reservaA.horaInicio < finB && reservaB.horaInicio < finA;
}


function procesarReservas() {
  const confirmadas = [];
  const rechazadas = [];

  for (const pedido of pedidos) {
    let motivo = motivoDeRechazo(pedido);

    if (!motivo) {
      for (const confirmada of confirmadas) {
        if (hayCruce(pedido, confirmada.reserva)) {
          const otra = confirmada.reserva;
          motivo = `se cruza con ${otra.cliente} (${horario(otra.horaInicio, otra.horas)})`;
          break;
        }
      }
    }

    if (motivo) {
      rechazadas.push({ reserva: pedido, motivo });
    } else {
      const cancha = buscarCancha(pedido.cancha);
      const precio = calcularPrecio(cancha, pedido.horaInicio, pedido.horas);
      confirmadas.push({ reserva: pedido, precio });
    }
  }

  return { confirmadas, rechazadas };
}

function ingresoDe(cancha, confirmadas) {
  let total = 0;
  for (const item of confirmadas) {
    if (item.reserva.cancha === cancha.nombre) total += item.precio;
  }
  return total;
}

function pedidosDe(cancha) {
  let cantidad = 0;
  for (const pedido of pedidos) {
    if (pedido.cancha === cancha.nombre) cantidad++;
  }
  return cantidad;
}

function horasLibresDe(cancha, confirmadas) {
  const libres = [];
  for (let h = HORA_APERTURA; h < HORA_CIERRE; h++) {
    let ocupada = false;
    for (const item of confirmadas) {
      const reserva = item.reserva;
      if (reserva.cancha === cancha.nombre && h >= reserva.horaInicio && h < reserva.horaInicio + reserva.horas) {
        ocupada = true;
        break;
      }
    }
    if (!ocupada) libres.push(hora(h));
  }
  return libres;
}

// Opción 1 : Ver horario, canchas y pedidos
function verCatalogoYPedidos() {
  console.log(`\nAtención de ${HORA_APERTURA}:00 a ${HORA_CIERRE}:00 (Recargo nocturno desde ${hora(INICIO_NOCTURNO)}: +${RECARGO_NOCTURNO * 100}%)`);

  console.log("\nCANCHAS");
  for (const cancha of canchas) {
    console.log(`  ${cancha.nombre} - ${cancha.tipo} - S/ ${cancha.precioPorHora} por hora`);
  }

  console.log("\nPEDIDOS");
  for (const pedido of pedidos) {
    console.log(`  ${pedido.cliente} - ${pedido.cancha} - ${pedido.horaInicio}:00 - ${pedido.horas}h`);
  }
}

// Opción 2 : Validar reservas individuales y calcular precios sin cruces
function evaluarReservasSinCruces() {
  console.log("\nEVALUACIÓN INDIVIDUAL DE PEDIDOS (SIN VALIDAR CRUCES)");
  for (const pedido of pedidos) {
    if (validarReserva(pedido)) {
      const cancha = buscarCancha(pedido.cancha);
      const precio = calcularPrecio(cancha, pedido.horaInicio, pedido.horas);
      console.log(`OK      ${pedido.cliente.padEnd(16)}${horario(pedido.horaInicio, pedido.horas).padEnd(16)}${soles(precio)}`);
    } else {
      console.log(`RECHAZO ${pedido.cliente.padEnd(16)}${motivoDeRechazo(pedido)}`);
    }
  }
}

// Opción 3 : Procesar reservas por orden de llegada detectando cruces
function procesarReservasConCruces() {
  const { confirmadas, rechazadas } = procesarReservas();

  console.log(`\nConfirmadas: ${confirmadas.length} / Rechazadas: ${rechazadas.length}\n`);
  for (const item of rechazadas) {
    console.log(`  ${item.reserva.cliente.padEnd(16)}${item.motivo}`);
  }
}

// Opción 4 : Mostrar reporte completo del día
function mostrarReporte() {
  const { confirmadas, rechazadas } = procesarReservas();

  console.log("\nCOMPLEJO DEPORTIVO · RESERVAS DEL DÍA");
  console.log(`Atención de ${hora(HORA_APERTURA)} a ${hora(HORA_CIERRE)} · recargo nocturno del 30 % desde las ${hora(INICIO_NOCTURNO)}`);

  console.log("\nCANCHAS");
  for (const cancha of canchas) {
    console.log(`  ${cancha.nombre.padEnd(11)}${cancha.tipo.padEnd(10)}${soles(cancha.precioPorHora)} por hora`);
  }

  console.log(`\nCONFIRMADAS (${confirmadas.length})`);
  for (let i = 0; i < confirmadas.length; i++) {
    const reserva = confirmadas[i].reserva;
    console.log(`  ${`${i + 1}.`.padEnd(4)}${reserva.cliente.padEnd(16)}${reserva.cancha.padEnd(11)}${horario(reserva.horaInicio, reserva.horas).padEnd(16)}${soles(confirmadas[i].precio)}`);
  }

  console.log(`\nRECHAZADAS (${rechazadas.length})`);
  for (let i = 0; i < rechazadas.length; i++) {
    const reserva = rechazadas[i].reserva;
    console.log(`  ${`${i + 1}.`.padEnd(4)}${reserva.cliente.padEnd(16)}${reserva.cancha.padEnd(11)}${horario(reserva.horaInicio, reserva.horas)}`);
    console.log(`      ${rechazadas[i].motivo}`);
  }
}

// Opción 5 : Mostrar resumen del día (ingresos, cancha más solicitada y horas libres)
function mostrarResumen() {
  const { confirmadas } = procesarReservas();

  let ingresoTotal = 0;
  for (const item of confirmadas) ingresoTotal += item.precio;

  let masSolicitada = canchas[0];
  for (const cancha of canchas) {
    if (pedidosDe(cancha) > pedidosDe(masSolicitada)) masSolicitada = cancha;
  }

  console.log("\nRESUMEN DEL DÍA");
  console.log(`  ${"Ingreso total".padEnd(23)}${soles(ingresoTotal)}`);
  for (const cancha of canchas) {
    console.log(`  ${cancha.nombre.padEnd(23)}${soles(ingresoDe(cancha, confirmadas))}`);
  }
  console.log(`  ${"Más solicitada".padEnd(23)}${masSolicitada.nombre} (${pedidosDe(masSolicitada)} pedidos)`);

  console.log("\n  Horas libres");
  for (const cancha of canchas) {
    const libres = horasLibresDe(cancha, confirmadas);
    console.log(`  ${`${cancha.nombre} (${libres.length}h)`.padEnd(18)}${libres.join(", ")}`);
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function mostrarMenu() {
  console.log("\n=== MENÚ PRINCIPAL ===");
  console.log("1. Ver horario, canchas y pedidos ");
  console.log("2. Validar reservas y calcular precios sin cruces ");
  console.log("3. Procesar reservas por orden de llegada con cruces ");
  console.log("4. Mostrar reporte completo del día ");
  console.log("5. Mostrar resumen del día: ingresos, demanda y horas libres ");
  console.log("0. Salir");

  rl.question("\nElige una opción: ", (opcion) => {
    switch (opcion.trim()) {
      case "1":
        verCatalogoYPedidos();
        break;
      case "2":
        evaluarReservasSinCruces();
        break;
      case "3":
        procesarReservasConCruces();
        break;
      case "4":
        mostrarReporte();
        break;
      case "5":
        mostrarResumen();
        break;
      case "0":
        console.log("¡Hasta luego!");
        rl.close();
        return;
      default:
        console.log("Opción no válida. Intenta de nuevo.");
    }
    mostrarMenu();
  });
}

mostrarMenu();