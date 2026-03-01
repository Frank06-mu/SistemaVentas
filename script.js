// ================= LOGIN =================
function login(){
    let user = document.getElementById("usuario").value;
    let pass = document.getElementById("password").value;

    if(user === "admin" && pass === "1234"){
        document.getElementById("loginContainer").style.display = "none";
        document.getElementById("app").style.display = "block";
        cargarModelos();
        cargarHistorial();
    } else {
        alert("Usuario o contraseña incorrectos");
    }
}

function logout(){
    location.reload();
}

// ================= CAMBIO DE PANTALLA =================
function mostrarVentas(){
    document.getElementById("pantallaVentas").style.display = "block";
    document.getElementById("pantallaHistorial").style.display = "none";
}

function mostrarHistorial(){
    document.getElementById("pantallaVentas").style.display = "none";
    document.getElementById("pantallaHistorial").style.display = "block";
    cargarHistorial();
}

// ================= BASE CELULARES =================
const celulares = [
    {modelo:"iPhone 15", precio:4500},
    {modelo:"Samsung S24", precio:4200},
    {modelo:"Xiaomi 14", precio:2800},
    {modelo:"Motorola Edge 40", precio:2300},
    {modelo:"Huawei P60", precio:3900}
];
// ================= PRODUCTOS PERSONALIZADOS =================

function agregarProducto(){

    let modelo = document.getElementById("nuevoModelo").value.trim();
    let precio = parseFloat(document.getElementById("nuevoPrecio").value);

    if(modelo === "" || !precio){
        alert("Completa los datos del producto");
        return;
    }

    let productosGuardados = JSON.parse(localStorage.getItem("productosExtra")) || [];

    productosGuardados.push({modelo, precio});

    localStorage.setItem("productosExtra", JSON.stringify(productosGuardados));

    alert("Producto agregado correctamente");

    document.getElementById("nuevoModelo").value = "";
    document.getElementById("nuevoPrecio").value = "";

    cargarModelos(); // 🔥 actualiza lista
}

let carrito = [];

function cargarModelos(){

    let select = document.getElementById("modelo");

    let productosExtra = JSON.parse(localStorage.getItem("productosExtra")) || [];

    let todosLosProductos = [...celulares, ...productosExtra];

    select.innerHTML = '<option value="">Seleccionar Modelo</option>';

    todosLosProductos.forEach(c=>{
        select.innerHTML += `
            <option value="${c.modelo}" data-precio="${c.precio}">
                ${c.modelo} - S/${c.precio}
            </option>
        `;
    });
}

// ================= AGREGAR AL CARRITO =================
function agregarVenta(){

    let cliente = document.getElementById("cliente").value.trim();
    let select = document.getElementById("modelo");
    let cantidad = parseInt(document.getElementById("cantidad").value);

    if(cliente === "" || select.selectedIndex === 0 || !cantidad){
        alert("Completa todos los campos");
        return;
    }

    let modelo = select.value;
    let precio = parseFloat(select.options[select.selectedIndex].dataset.precio);
    let total = precio * cantidad;

    carrito.push({cliente, modelo, precio, cantidad, total});

    mostrarCarrito();
    actualizarTotal();

    document.getElementById("cantidad").value = "";
}

// ================= MOSTRAR CARRITO =================
function mostrarCarrito(){
    let tabla = document.getElementById("tablaVentas");
    tabla.innerHTML = "";

    carrito.forEach(v=>{
        tabla.innerHTML += `
            <tr>
                <td>${v.cliente}</td>
                <td>${v.modelo}</td>
                <td>S/ ${v.precio}</td>
                <td>${v.cantidad}</td>
                <td>S/ ${v.total}</td>
            </tr>
        `;
    });
}

// ================= TOTAL =================
function actualizarTotal(){
    let total = carrito.reduce((acc,v)=> acc + v.total, 0);
    document.getElementById("totalGeneral").innerText =
        "Total General: S/ " + total;
}

// ================= FINALIZAR VENTA =================
function finalizarVenta(){

    if(carrito.length === 0){
        alert("No hay productos en el carrito");
        return;
    }

    let historial = JSON.parse(localStorage.getItem("historial")) || [];
    historial.push(...carrito);
    localStorage.setItem("historial", JSON.stringify(historial));

    mostrarBaucher(); // 🔥 ahora muestra el comprobante
}

// ================= HISTORIAL =================
function cargarHistorial(){

    let historial = JSON.parse(localStorage.getItem("historial")) || [];
    let tabla = document.getElementById("tablaHistorial");
    tabla.innerHTML = "";

    historial.forEach(v=>{
        tabla.innerHTML += `
            <tr>
                <td>${v.cliente}</td>
                <td>${v.modelo}</td>
                <td>S/ ${v.total}</td>
            </tr>
        `;
    });
}

// ================= MOSTRAR BAUCHER =================
function mostrarBaucher(){

    if(carrito.length === 0){
        alert("No hay productos en el carrito");
        return;
    }

    // Ocultar otras pantallas
    document.getElementById("pantallaVentas").style.display = "none";
    document.getElementById("pantallaHistorial").style.display = "none";
    document.getElementById("pantallaBaucher").style.display = "block";

    let fecha = new Date().toLocaleString();
    document.getElementById("baucherFecha").innerText = fecha;
    document.getElementById("baucherCliente").innerText = carrito[0].cliente;

    let tabla = document.getElementById("baucherTabla");
    tabla.innerHTML = "";

    let totalFinal = 0;

    carrito.forEach(v=>{
        tabla.innerHTML += `
            <tr>
                <td>${v.modelo}</td>
                <td>${v.cantidad}</td>
                <td>S/ ${v.total}</td>
            </tr>
        `;
        totalFinal += v.total;
    });

    document.getElementById("baucherTotal").innerText =
        "Total Pagado: S/ " + totalFinal;
}

// ================= IMPRIMIR =================
function imprimirBaucher(){
    window.print();
}

// ================= VOLVER =================
function volverVentas(){
    document.getElementById("pantallaBaucher").style.display = "none";
    document.getElementById("pantallaVentas").style.display = "block";
}

