const botonVisible = document.querySelector('.btn-success');//seleccionando el html
const contenedordeProductos = document.getElementById('prodRow');


const Api = 'https://fakestoreapi.com/products';//la api


botonVisible.addEventListener("click", obtenerDatos);//usamos el clik y se llama a la funcion

async function obtenerDatos() {//promesa
    try {
        const respuesta = await fetch(Api);
        if (!respuesta.ok) {
            throw new Error("Error en la conexion");
        }
        const listaProductos = await respuesta.json();
        contenedordeProductos.innerHTML = "";
        listaProductos.forEach(item => {//recorriendo la lista
            
            //tarjetas html con diseño
            const cardHTML = `
            <div class="col-12 col-sm-6 col-md-3 mb-4">
                <div class="card h-100"> 
                    <img src="${item.image}" class="card-img-top p-3" alt="${item.title}" style="height: 200px; object-fit: contain;">
                    <div class="card-body d-flex flex-column justify-content-between">
                        <h5 class="card-title text-truncate">${item.title}</h5>
                        <p class="card-text text-muted mb-1"><small>${item.category}</small></p>
                        <p class="card-text fw-bold text-success">$${item.price}</p>
                    </div>
                </div>
            </div>
            `;
            contenedordeProductos.insertAdjacentHTML('beforeend', cardHTML);//inyectando tarjeta al contenedor
        });

    } catch (error) {
        
        console.error("Algo salió mal, intentalo mas tarde", error);
    }
};