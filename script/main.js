import { obtenerCoordenadas, obtenerClima } from "./service.js";
import { mostrarSpinner, mostrarClima, mostrarError } from "./ui.js";

const form = document.getElementById("form-clima");
const input = document.getElementById("ciudad");

form.addEventListener("submit", async function(e){

  e.preventDefault();

  const ciudad = input.value.trim();

  if(ciudad === ""){
    mostrarError("Escribe una ciudad");
    return;
  }

  try{

    mostrarSpinner();

    const lugar = await obtenerCoordenadas(ciudad);

    const clima = await obtenerClima(
      lugar.latitude,
      lugar.longitude
    );

    mostrarClima(lugar.name, clima);

  }catch(error){

    mostrarError(error.message);

  }

});