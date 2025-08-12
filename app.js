// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
function agregarAmigo() {
    const nuevoAmigo = document.getElementById('amigo');

    // Obtener el valor (texto) introducido por el usuario
    const amigo = nuevoAmigo.value.trim(); // .trim() elimina espacios en blanco al inicio y final

    if (amigo !== '') {
        // 1. Obtener una referencia a la lista
        const listaDeAmigos = document.getElementById('listaAmigos');

        // 2. Crear el nuevo elemento <li>
        const nuevoAmigo = document.createElement('li'); // Crea un elemento HTML <li>

        // 3. Establecer el contenido de texto para el nuevo <li>
        nuevoAmigo.textContent = amigo; // Asigna el texto "Pan" al <li>

        // 4. Añadir el nuevo <li> a la lista
        listaDeAmigos.appendChild(nuevoAmigo); // Agrega 'Pan' al final de la lista
    } else {
         alert('Por favor, escribe el nombre de un amigo.');
 }
    };