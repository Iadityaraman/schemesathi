/**
 * SchemeSathi - Impact Dashboard (Chart.js)
 * Renders benefit value by category and top matched schemes with dark/light theme support.
 */
window.DashboardModule = (function () {
  let categoryChartInstance = null;
  let topSchemesChartInstance = null;

  function renderCharts(matchedSchemes, impact, lang) {
    if (typeof window.Chart === "undefined") return;

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const textColor = isDark ? "#cbd5e1" : "#334155";
    const gridColor = isDark ? "rgba(148,163,184,0.15)" : "rgba(15,23,42,0.08)";

    const catCtx = document.getElementById("categoryChart");
    const topCtx = document.getElementById("topSchemesChart");
    if (!catCtx || !topCtx) return;

    if (categoryChartInstance) categoryChartInstance.destroy();
    if (topSchemesChartInstance) topSchemesChartInstance.destroy();

    const catEntries = Object.entries(impact.byCategory || {});
    const catLabels = catEntries.length
      ? catEntries.map(([cat]) => window.t(`cat_${cat}`, lang))
      : [window.t("resultsEmptyTitle", lang)];
    const catValues = catEntries.length ? catEntries.map(([, val]) => val) : [1];

    categoryChartInstance = new window.Chart(catCtx, {
      type: "doughnut",
      data: {
        labels: catLabels,
        datasets: [
          {
            data: catValues,
            backgroundColor: ["#FF7A00", "#0B3B8C", "#138808", "#0EA5E9", "#8B5CF6", "#EC4899", "#EAB308", "#14B8A6"],
            borderWidth: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: "bottom", labels: { color: textColor, boxWidth: 12 } }
        }
      }
    });

    const top5 = [...matchedSchemes].sort((a, b) => b.benefitValue - a.benefitValue).slice(0, 5);
    const topLabels = top5.length
      ? top5.map((s) => (s.name[lang].length > 26 ? s.name[lang].slice(0, 26) + "…" : s.name[lang]))
      : ["—"];
    const topValues = top5.length ? top5.map((s) => s.benefitValue) : [0];

    topSchemesChartInstance = new window.Chart(topCtx, {
      type: "bar",
      data: {
        labels: topLabels,
        datasets: [
          {
            label: "₹",
            data: topValues,
            backgroundColor: isDark ? "#3b82f6" : "#0b3b8c",
            borderRadius: 8
          }
        ]
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { ticks: { color: textColor }, grid: { color: gridColor } },
          y: { ticks: { color: textColor }, grid: { display: false } }
        }
      }
    });
  }

  return { renderCharts };
})();
