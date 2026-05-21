const boton = document.getElementById("boton");

const colorAnteriorTexto = document.getElementById("colorAnterior");
const colorActualTexto = document.getElementById("colorActual");

const arriba = document.querySelector(".arriba");
const abajo = document.querySelector(".abajo");


function generarColorHexAleatorio(){

    let digitos = "0123456789ABCDEF";
    let colorHex = "#";

    for(let i = 0; i < 6; i++){
        let indiceAleatorio = Math.floor(Math.random() * 16);
        colorHex += digitos[indiceAleatorio];
    }

    return colorHex;
}

let colorActual = "#FFFFFF";

boton.addEventListener("click", function(){

   arriba.style.backgroundColor= colorActual;
   colorAnteriorTexto.textContent= colorActual;

   let nuevoColor = generarColorHexAleatorio();

   abajo.style.backgroundColor= nuevoColor;
   colorActualTexto.textContent= nuevoColor;

   colorActual = nuevoColor;
})