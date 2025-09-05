let excelData = []; // store excel data globally
let barChart, pieChart;

// ✅ Handle Excel Upload
document.getElementById("excelFile").addEventListener("change", handleFile);

function handleFile(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    const data = new Uint8Array(e.target.result);
    const workbook = XLSX.read(data, { type: "array" });

    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const json = XLSX.utils.sheet_to_json(sheet, { header: 1 });

    displayTable(json);
    excelData = json;
  };
  reader.readAsArrayBuffer(file);
}

// ✅ Display Excel Data in Table
function displayTable(data) {
  const tableHead = document.querySelector("#excelTable thead");
  const tableBody = document.querySelector("#excelTable tbody");
  tableHead.innerHTML = "";
  tableBody.innerHTML = "";

  if (data.length === 0) return;

  // header row
  const headerRow = document.createElement("tr");
  data[0].forEach(header => {
    const th = document.createElement("th");
    th.textContent = header;
    headerRow.appendChild(th);
  });
  tableHead.appendChild(headerRow);

  // body rows
  for (let i = 1; i < data.length; i++) {
    const row = document.createElement("tr");
    data[i].forEach(cell => {
      const td = document.createElement("td");
      td.textContent = cell;
      row.appendChild(td);
    });
    tableBody.appendChild(row);
  }
}

// ✅ Show Bar Chart
document.getElementById("showBarChart").addEventListener("click", () => {
  if (excelData.length < 2) return alert("Upload an Excel file first!");

  const labels = excelData.slice(1).map(row => row[0]);
  const values = excelData.slice(1).map(row => row[1]);

  if (barChart) barChart.destroy();
  const ctx = document.getElementById("dynamicBarChart").getContext("2d");
  barChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [{
        label: excelData[0][1] || "Values",
        data: values,
        backgroundColor: "rgba(37,117,252,0.7)",
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { y: { beginAtZero: true } }
    }
  });
});

// ✅ Show Pie Chart
document.getElementById("showPieChart").addEventListener("click", () => {
  if (excelData.length < 2) return alert("Upload an Excel file first!");

  const labels = excelData.slice(1).map(row => row[0]);
  const values = excelData.slice(1).map(row => row[1]);

  if (pieChart) pieChart.destroy();
  const ctx = document.getElementById("dynamicPieChart").getContext("2d");
  pieChart = new Chart(ctx, {
    type: "pie",
    data: {
      labels,
      datasets: [{
        data: values,
        backgroundColor: ["#6a11cb", "#2575fc", "#ffcc00", "#27ae60", "#f39c12", "#e74c3c"]
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: "bottom" } }
    }
  });
});
