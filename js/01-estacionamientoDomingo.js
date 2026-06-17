let dia = prompt("Ingrese el día de la semana: ");
let vehiculo = Number(
  prompt("Ingrese el tipo de vehículo (1: Motocicleta, 2: Auto, 3: Autobús): "),
);

if (dia.toLowerCase() === "domingo") {
  alert("El costo es: 0$");
  console.log("Los domingos se aplica un 100% de descuento")
} else {
  switch (vehiculo) {
    case 1:
      alert("El costo es: 5$");
      break;
    case 2:
        alert("El costo es: 10$");
        break
        case 3:
            alert("El costo es: 20$");
            break
            default:
                alert("El vehículo seleccionado no es válido.")
  }
}
