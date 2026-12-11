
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

console.log(`Atención de ${HORA_APERTURA}:00 a ${HORA_CIERRE}:00`);

console.log("\nCANCHAS");
for (const cancha of canchas) {
  console.log(`  ${cancha.nombre} - ${cancha.tipo} - S/ ${cancha.precioPorHora} por hora`);
}

console.log("\nPEDIDOS");
for (const pedido of pedidos) {
  console.log(`  ${pedido.cliente} - ${pedido.cancha} - ${pedido.horaInicio}:00 - ${pedido.horas}h`);
}
