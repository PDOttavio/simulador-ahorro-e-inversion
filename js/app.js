document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("simuladorForm");
  const resultado = document.getElementById("resultado");
  const resumen = document.getElementById("resumen");
  const tablaBody = document.querySelector("#tablaResultados tbody");
  const btnCSV = document.getElementById("descargarCSV");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const monto = parseFloat(document.getElementById("monto").value);
    const plazo = parseInt(document.getElementById("plazo").value);
    const tasa = parseFloat(document.getElementById("tasa").value) / 100;
    const moneda = document.getElementById("moneda").value;

    if (!nombre || monto <= 0 || plazo <= 0 || tasa < 0) {
      alert("Por favor, completá todos los campos correctamente.");
      return;
    }

    // Calcular resultados
    let saldo = monto;
    const resultados = [];

    for (let i = 1; i <= plazo; i++) {
      saldo += saldo * tasa;
      resultados.push({ mes: i, saldo: saldo });
    }

    mostrarResultados(nombre, monto, tasa, plazo, resultados, moneda);
  });

  function mostrarResultados(nombre, monto, tasa, plazo, resultados, moneda) {
    resultado.classList.remove("hidden");

    resumen.innerHTML = `Hola <strong>${nombre}</strong>, invertiste <strong>${moneda}${monto.toFixed(
      2
    )}</strong> a una tasa del <strong>${(tasa * 100).toFixed(
      2
    )}%</strong> mensual durante <strong>${plazo}</strong> meses.<br>
    Tu capital final será de <strong>${moneda}${resultados[resultados.length - 1].saldo.toFixed(2)}</strong>.`;

    tablaBody.innerHTML = "";
    resultados.forEach((r) => {
      const fila = document.createElement("tr");
      fila.innerHTML = `<td>${r.mes}</td><td>${moneda}${r.saldo.toFixed(2)}</td>`;
      tablaBody.appendChild(fila);
    });

    btnCSV.onclick = () => exportarCSV(resultados, moneda);
  }

  function exportarCSV(resultados, moneda) {
    let csv = "Mes,Saldo\n";
    resultados.forEach((r) => {
      csv += `${r.mes},${moneda}${r.saldo.toFixed(2)}\n`;
    });

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "simulacion.csv";
    link.click();
  }
});
