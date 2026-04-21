let datosVentas = {}; // 🔥 Usamos objeto en lugar de arrays
let grafico = null;

// Orden correcto de meses
const ordenMeses = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

// Evento del formulario
document.getElementById("formVentas").addEventListener("submit", function(e) {
    e.preventDefault();

    let mesInput = document.getElementById("mes").value.trim();
    let venta = Number(document.getElementById("ventas").value);

    // Normalizar texto
    let mes = mesInput.charAt(0).toUpperCase() + mesInput.slice(1).toLowerCase();

    // Validar mes
    if (!ordenMeses.includes(mes)) {
        alert("Mes inválido. Ejemplo: Enero, Febrero...");
        return;
    }

    // 🔥 Guardar (si existe, lo reemplaza)
    datosVentas[mes] = venta;

    actualizarGrafico();

    document.getElementById("formVentas").reset();
});

// Función para actualizar gráfico
function actualizarGrafico() {
    const ctx = document.getElementById("grafico").getContext("2d");

    if (grafico) {
        grafico.destroy();
    }

    // 🔥 Ordenar SIEMPRE según calendario
    let mesesOrdenados = ordenMeses.filter(mes => datosVentas[mes] !== undefined);
    let ventasOrdenadas = mesesOrdenados.map(mes => datosVentas[mes]);

    grafico = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: mesesOrdenados,
            datasets: [{
                label: 'Ventas por Mes',
                data: ventasOrdenadas,
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Botón reiniciar
function reiniciar() {
    datosVentas = {};

    if (grafico) {
        grafico.destroy();
        grafico = null;
    }
}