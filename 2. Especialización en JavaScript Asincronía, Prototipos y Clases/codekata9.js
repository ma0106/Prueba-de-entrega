// Code Kata 9: Obtén datos de una API con una petición AJAX (GET).
// Al pulsar el botón se llama a https://www.boredapi.com/api/activity
// y el resultado se muestra dentro del div con clase "activity".

// Escuchamos el evento click del botón y usamos una arrow function.
document.querySelector(".request").addEventListener("click", (event) => {
    requestActivity();
});

function requestActivity() {
    const url = "https://www.boredapi.com/api/activity";
    const http = new XMLHttpRequest();

    http.open("GET", url);

    http.onreadystatechange = function () {
        if (this.readyState === 4 && this.status === 200) {
            insertOutputResponse(this.response);
        }
    };

    // Sin send() la petición nunca se realiza.
    http.send();
}

function insertOutputResponse(response) {
    // Convertimos el texto JSON devuelto por el servidor en un objeto.
    const decodedResponse = JSON.parse(response);
    const container = document.querySelector(".activity");

    // Vaciamos el contenedor antes de insertar cada nueva actividad.
    container.innerHTML = "";

    const activity = document.createElement("h4");
    activity.append(decodedResponse.activity);
    container.append(activity);

    const link = document.createElement("a");
    link.href = decodedResponse.link;
    link.textContent = decodedResponse.link;
    link.target = "_blank";
    container.append(link);

    const type = document.createElement("p");
    type.append(decodedResponse.type);
    container.append(type);
}
