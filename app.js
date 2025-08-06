let arrayAmigos = [];

//Función que permite adicionar los amigos digitados por el usuario
function agregarAmigo() {
    let nuevoAmigo = document.getElementById('amigo').value;
    if (!Boolean(nuevoAmigo)) {
        alert("Debe digitar el nombre de un amigo!");
        return;
    } else {
        arrayAmigos.push(nuevoAmigo);
        mostrarListaAmigos(arrayAmigos);

        console.log(arrayAmigos);
    }
}

//Función para ir mostrando en pantalla la lista de amigos cada vez que se añade uno
function mostrarListaAmigos(nuevoArray) {
    let listaAmigos = document.getElementById("listaAmigos");

    document.getElementById('amigo').value = ''; //Limpiar cuadro de texto
    listaAmigos.innerHTML = ""; //Limpiar la lista

    for (let i = 0; i < nuevoArray.length; i++) {
        let nuevoItemLista = document.createElement("li"); //Creamos el <li></li>
        nuevoItemLista.textContent = nuevoArray[i];  //Asignamos el texto del elemento actual del array
        listaAmigos.appendChild(nuevoItemLista); //Relacionamos el elemento a la lista
    }
}

//Función para generar aleatoriamente un índice para el amigo secreto
function sortearAmigo() {
    if (arrayAmigos.length == 0) {
        alert("Debe ingresar una lista de amigos.");
        return;
    }

    let indice = Math.floor(Math.random() * arrayAmigos.length); //Incluyendo el 0
    alert(`Tu amigo secreto es: ${arrayAmigos[indice]}`);
    return;
}
