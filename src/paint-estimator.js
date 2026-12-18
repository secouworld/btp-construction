(function (root, factory) {
  const estimator = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = estimator;
  } else {
    root.PaintEstimator = estimator;
  }
})(typeof globalThis === "undefined" ? this : globalThis, function () {
  "use strict";

  function calculatePaint({ width, height, wallCount, openingArea, coverage, coats }) {
    const values = { width, height, wallCount, openingArea, coverage, coats };
    for (const [name, value] of Object.entries(values)) {
      if (!Number.isFinite(value)) throw new Error(`${name} doit être un nombre.`);
    }
    if (width <= 0 || height <= 0 || wallCount <= 0 || coverage <= 0 || coats <= 0) {
      throw new Error("Les dimensions, le nombre de couches et le rendement doivent être positifs.");
    }
    if (!Number.isInteger(wallCount) || !Number.isInteger(coats)) {
      throw new Error("Le nombre de murs et de couches doit être entier.");
    }

    const grossArea = width * height * wallCount;
    if (openingArea < 0 || openingArea >= grossArea) {
      throw new Error("La surface des ouvertures doit être positive ou nulle et inférieure à la surface brute.");
    }
    const netArea = grossArea - openingArea;
    return {
      grossArea,
      netArea,
      totalPaintLitres: (netArea * coats) / coverage,
      coats,
    };
  }

  function toCsv(result) {
    const rows = [
      ["Surface brute (m2)", "Surface nette (m2)", "Couches", "Rendement saisi (m2/L)", "Volume théorique (L)"],
      [
        result.grossArea.toFixed(2),
        result.netArea.toFixed(2),
        result.coats,
        result.coverage.toFixed(2),
        result.totalPaintLitres.toFixed(2),
      ],
    ];
    const csvRows = rows.map((row) =>
      row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
    );
    return `\uFEFF${csvRows.join("\r\n")}\r\n`;
  }

  return { calculatePaint, toCsv };
});
