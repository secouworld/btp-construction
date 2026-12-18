"use strict";

const form = document.querySelector("#estimate-form");
const result = document.querySelector("#result");
const statusMessage = document.querySelector("#status");
const exportButton = document.querySelector("#export-csv");
let latestEstimate = null;

form.addEventListener("submit", (event) => {
  event.preventDefault();
  statusMessage.textContent = "";
  const data = new FormData(form);
  try {
    latestEstimate = PaintEstimator.calculatePaint({
      width: Number(data.get("width")),
      height: Number(data.get("height")),
      wallCount: Number(data.get("wallCount")),
      openingArea: Number(data.get("openingArea")),
      coverage: Number(data.get("coverage")),
      coats: Number(data.get("coats")),
    });
    latestEstimate.coverage = Number(data.get("coverage"));
    document.querySelector("#gross-area").textContent = latestEstimate.grossArea.toFixed(2);
    document.querySelector("#net-area").textContent = latestEstimate.netArea.toFixed(2);
    document.querySelector("#litres").textContent = latestEstimate.totalPaintLitres.toFixed(2);
    result.hidden = false;
    exportButton.disabled = false;
    statusMessage.textContent = "Estimation théorique calculée.";
  } catch (error) {
    latestEstimate = null;
    result.hidden = true;
    exportButton.disabled = true;
    statusMessage.textContent = error.message;
  }
});

exportButton.addEventListener("click", () => {
  if (!latestEstimate) return;
  const url = URL.createObjectURL(
    new Blob([PaintEstimator.toCsv(latestEstimate)], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "estimation-peinture.csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  statusMessage.textContent = "Estimation CSV préparée sur cet appareil.";
});
