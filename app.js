const formulario =
document.getElementById("formulario");

const lista =
document.getElementById("listaIncidentes");

const total =
document.getElementById("total");

const pendientes =
document.getElementById("pendientes");

const resueltos =
document.getElementById("resueltos");

let incidentes = [];

formulario.addEventListener(
    "submit",
    guardarIncidente
);

function guardarIncidente(e){

    e.preventDefault();

    const incidente = {

        titulo:
        document.getElementById("titulo").value,

        descripcion:
        document.getElementById("descripcion").value,

        categoria:
        document.getElementById("categoria").value,

        estado:"Pendiente",

        fecha:
        new Date().toLocaleDateString()

    };

    incidentes.push(incidente);

    mostrarIncidentes();

    formulario.reset();

}

function mostrarIncidentes(){

    lista.innerHTML = "";

    let pendientesCount = 0;
    let resueltosCount = 0;

    for(let i=0;i<incidentes.length;i++){

        if(incidentes[i].estado=="Pendiente"){
            pendientesCount++;
        }else{
            resueltosCount++;
        }

        lista.innerHTML += `

        <div class="card">

            <h3>
                ${incidentes[i].titulo}
            </h3>

            <p>
                ${incidentes[i].descripcion}
            </p>

            <p>
                <b>Categoría:</b>
                ${incidentes[i].categoria}
            </p>

            <p>
                <b>Fecha:</b>
                ${incidentes[i].fecha}
            </p>

            <p class="estado
            ${incidentes[i].estado=="Pendiente"
            ? "pendiente"
            : "resuelto"}">

            ${incidentes[i].estado}

            </p>

            <div class="botones">

                <button
                class="btnResolver"
                onclick="resolver(${i})">

                Resolver

                </button>

                <button
                class="btnEliminar"
                onclick="eliminarIncidente(${i})">

                Eliminar

                </button>

            </div>

        </div>

        `;
    }

    total.textContent =
    incidentes.length;

    pendientes.textContent =
    pendientesCount;

    resueltos.textContent =
    resueltosCount;

}

function resolver(index){

    incidentes[index].estado =
    "Resuelto";

    mostrarIncidentes();

}

function eliminarIncidente(index){

    incidentes.splice(index,1);

    mostrarIncidentes();

}