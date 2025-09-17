// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let listaAmigos = [];

// Función para agregar un amigo a la lista
function agregarAmigo() {
    let inputAmigo = document.getElementById("amigo");
    let nombre = inputAmigo.value.trim();
    
    // Validar que el campo no esté vacío
    if (nombre === "") {
        alert("Por favor, ingresa un nombre válido.");
        return;
    }
    
    // Agregar el nombre a la lista
    listaAmigos.push(nombre);
    
    // Limpiar el campo de entrada
    inputAmigo.value = "";
    
    // Actualizar la lista visual
    actualizarListaAmigos();
    
    console.log("Lista actualizada:", listaAmigos);
}

// Función para actualizar la lista visual de amigos
function actualizarListaAmigos() {
    let listaAmigosElement = document.getElementById("listaAmigos");
    
    // Limpiar la lista actual
    listaAmigosElement.innerHTML = "";
    
    // Agregar cada amigo a la lista
    listaAmigos.forEach(amigo => {
        let li = document.createElement("li");
        li.textContent = amigo;
        listaAmigosElement.appendChild(li);
    });
}

// Función para sortear un amigo secreto
function sortearAmigo() {
    // Validar que haya amigos en la lista
    if (listaAmigos.length === 0) {
        alert("Por favor, agrega al menos un amigo a la lista antes de sortear.");
        return;
    }
    
    // Seleccionar un amigo aleatorio
    let indiceAleatorio = Math.floor(Math.random() * listaAmigos.length);
    let amigoSeleccionado = listaAmigos[indiceAleatorio];
    
    // Mostrar el resultado
    let resultadoElement = document.getElementById("resultado");
    resultadoElement.innerHTML = `<li>¡El amigo secreto es: <strong>${amigoSeleccionado}</strong>!</li>`;
    
    console.log("Amigo secreto seleccionado:", amigoSeleccionado);
}