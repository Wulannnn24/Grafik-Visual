import { Chart, registerables } from "chart.js";
import { createCanvas } from "canvas";
import http from "http";

// Register komponen Chart.js
Chart.register(...registerables);

const server = http.createServer((req, res) => {
  const width = 500;
  const height = 300;

  // Buat 4 canvas untuk 4 grafik
  const canvases = Array.from({ length: 4 }, () => createCanvas(width, height));
  const contexts = canvases.map((c) => c.getContext("2d"));

  // Data
  const labels = ["Nirmala", "Wulan", "Nurul", "Suci", "Nabila"];
  const dataValues = [15, 20, 25, 30, 18];
  const colors = ["#60a5fa", "#f472b6", "#f87171", "#34d399", "#fbbf24"];

  // Plugin untuk menampilkan nilai
  const showDataLabels = {
    id: "showDataLabels",
    afterDatasetsDraw(chart) {
      const { ctx } = chart;
      chart.data.datasets.forEach((dataset, i) => {
        const meta = chart.getDatasetMeta(i);
        meta.data.forEach((element, index) => {
          const value = dataset.data[index];
          const position = element.tooltipPosition();

          ctx.save();
          ctx.fillStyle = "#111827";
          ctx.font = "bold 13px Poppins";
          ctx.textAlign = "center";
          ctx.textBaseline = "bottom";
          ctx.fillText(value, position.x, position.y - 5);
          ctx.restore();
        });
      });
    },
  };

  // Grafik 1: Bar Chart
  new Chart(contexts[0], {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Bar",
          data: dataValues,
          backgroundColor: colors,
          borderRadius: 8,
        },
      ],
    },
    options: {
      responsive: false,
      plugins: {
        title: {
          display: true,
          text: "Bar Chart",
          color: "#111827",
          font: { size: 16, weight: "bold" },
        },
        legend: { display: false },
      },
      scales: {
        x: { ticks: { color: "#374151" } },
        y: { ticks: { color: "#374151" } },
      },
    },
    plugins: [showDataLabels],
  });

  // Grafik 2: Line Chart
  new Chart(contexts[1], {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "Line",
          data: dataValues,
          borderColor: "#3b82f6",
          fill: false,
          tension: 0.4,
          pointBackgroundColor: "#2563eb",
          pointBorderWidth: 3,
        },
      ],
    },
    options: {
      responsive: false,
      plugins: {
        title: {
          display: true,
          text: "Line Chart",
          color: "#111827",
          font: { size: 16, weight: "bold" },
        },
      },
      scales: {
        x: { ticks: { color: "#374151" } },
        y: { ticks: { color: "#374151" } },
      },
    },
    plugins: [showDataLabels],
  });

  // Grafik 3: Pie Chart
  new Chart(contexts[2], {
    type: "pie",
    data: {
      labels,
      datasets: [
        {
          label: "Pie",
          data: dataValues,
          backgroundColor: colors,
          borderColor: "#fff",
          borderWidth: 2,
        },
      ],
    },
    options: {
      responsive: false,
      plugins: {
        title: {
          display: true,
          text: "Pie Chart",
          color: "#111827",
          font: { size: 16, weight: "bold" },
        },
        legend: {
          position: "bottom",
          labels: { color: "#374151", font: { size: 12 } },
        },
      },
    },
    plugins: [showDataLabels],
  });

  // Grafik 4: Doughnut Chart
  new Chart(contexts[3], {
    type: "doughnut",
    data: {
      labels,
      datasets: [
        {
          label: "Doughnut",
          data: dataValues,
          backgroundColor: colors,
          borderWidth: 2,
        },
      ],
    },
    options: {
      responsive: false,
      cutout: "60%",
      plugins: {
        title: {
          display: true,
          text: "Doughnut Chart",
          color: "#111827",
          font: { size: 16, weight: "bold" },
        },
        legend: {
          position: "bottom",
          labels: { color: "#374151", font: { size: 12 } },
        },
      },
    },
    plugins: [showDataLabels],
  });

  
  const imagesBase64 = canvases.map((canvas) => {
    const img = canvas.toBuffer("image/png").toString("base64");
    return `
      <div style="background:#fff; border-radius:16px; padding:20px; box-shadow:0 4px 8px rgba(0,0,0,0.1);
                  margin:20px auto; width:520px;">
        <img src="data:image/png;base64,${img}" style="width:460px; border-radius:12px;">
      </div>
    `;
  });

 
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(`
    <html>
      <head>
        <title>Grafik - Visual</title>
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap" rel="stylesheet">
      </head>
      <body style="font-family:'Poppins', sans-serif; background-color:#f3f4f6; text-align:center; margin:0; padding:30px;">
        <h1 style="color:#111827;"> Grafik Nilai Tugas Mahasiswa</h1>
        <div style="display:flex-column; flex-wrap:wrap; justify-content:center;">
          ${imagesBase64.join("")}
        </div>
      </body>
    </html>
  `);
});

server.listen(3000, () => {
  console.log("Server berjalan di http://localhost:3000");
});
