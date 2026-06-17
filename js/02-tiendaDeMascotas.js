let esMiembro = prompt("¿Es miembro del club? (si/no)").toLowerCase() === "si";
let tipoMascota = prompt("¿Su mascota es perro, gato o ave?: ").toLowerCase();
let descuento = 0;

if (esMiembro) {
  switch (tipoMascota) {
    case "perro":
      descuento = 15;
      break;
    case "gato":
      descuento = 10;
      break;
    case "ave":
      descuento = 5;
      break;
    default:
      descuento = 0;
  }
} else {
  descuento = 0;
}

alert("El descuento total es: " + descuento + "%");
