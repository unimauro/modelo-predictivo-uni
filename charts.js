// Chart.js — gráficos de la presentación
// Se ejecuta tras la inicialización de Reveal y al cambiar de slide.

const _chartInstances = {};

function destroyIfExists(key) {
    if (_chartInstances[key]) {
        _chartInstances[key].destroy();
        delete _chartInstances[key];
    }
}

function makeChart(canvasId, config) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    destroyIfExists(canvasId);
    _chartInstances[canvasId] = new Chart(canvas.getContext('2d'), config);
}

function initCharts() {
    // ---------- 1. Hallazgos de la literatura ----------
    makeChart('literatureChart', {
        type: 'bar',
        data: {
            labels: ['Bayesianos\n+ Árboles', 'SVM\n(Ingeniería)', 'AdaBoost\n+ Árboles', 'Redes\nNeuronales', 'Modelo\nPropuesto'],
            datasets: [{
                label: 'Precisión reportada (%)',
                data: [91.67, 88, 86, 84, 90],
                backgroundColor: [
                    'rgba(183, 28, 28, 0.85)',
                    'rgba(229, 57, 53, 0.85)',
                    'rgba(245, 158, 11, 0.85)',
                    'rgba(59, 130, 246, 0.85)',
                    'rgba(34, 197, 94, 0.85)'
                ],
                borderRadius: 8,
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: { label: ctx => ctx.parsed.y + '%' }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: { callback: v => v + '%', font: { size: 11 } },
                    grid: { color: '#eee' }
                },
                x: {
                    ticks: { font: { size: 10 } },
                    grid: { display: false }
                }
            }
        }
    });

    // ---------- 2. Importancia de variables ----------
    makeChart('featureImportanceChart', {
        type: 'bar',
        data: {
            labels: [
                'Calificaciones previas',
                'Asistencia a clases',
                'Hábitos de estudio',
                'Motivación',
                'Nivel de depresión',
                'Vulnerabilidad psicosocial',
                'Ingresos familiares',
                'Apoyo familiar',
                'Uso de plataformas',
                'Interacción docente'
            ],
            datasets: [{
                label: 'Importancia (%)',
                data: [18.5, 14.2, 12.8, 10.5, 8.7, 7.9, 7.2, 6.5, 7.0, 6.7],
                backgroundColor: [
                    'rgba(59, 130, 246, 0.85)',
                    'rgba(59, 130, 246, 0.85)',
                    'rgba(34, 197, 94, 0.85)',
                    'rgba(139, 92, 246, 0.85)',
                    'rgba(139, 92, 246, 0.85)',
                    'rgba(139, 92, 246, 0.85)',
                    'rgba(183, 28, 28, 0.85)',
                    'rgba(20, 184, 166, 0.85)',
                    'rgba(34, 197, 94, 0.85)',
                    'rgba(34, 197, 94, 0.85)'
                ],
                borderRadius: 6,
                borderWidth: 0
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                title: { display: false },
                tooltip: { callbacks: { label: ctx => ctx.parsed.x + '%' } }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    max: 20,
                    ticks: { callback: v => v + '%', font: { size: 11 } },
                    grid: { color: '#eee' }
                },
                y: {
                    ticks: { font: { size: 12 } },
                    grid: { display: false }
                }
            }
        }
    });

    // ---------- 3. Métricas de desempeño ----------
    makeChart('performanceChart', {
        type: 'radar',
        data: {
            labels: ['Accuracy', 'Precision', 'Recall', 'F1-Score', 'ROC-AUC', 'Especificidad'],
            datasets: [{
                label: 'Modelo SVM (RBF)',
                data: [89, 86, 92, 89, 94, 87],
                backgroundColor: 'rgba(183, 28, 28, 0.25)',
                borderColor: 'rgba(183, 28, 28, 1)',
                borderWidth: 2,
                pointBackgroundColor: 'rgba(183, 28, 28, 1)',
                pointRadius: 4
            }, {
                label: 'Línea base (Logística)',
                data: [78, 75, 81, 78, 82, 76],
                backgroundColor: 'rgba(59, 130, 246, 0.15)',
                borderColor: 'rgba(59, 130, 246, 1)',
                borderWidth: 2,
                pointBackgroundColor: 'rgba(59, 130, 246, 1)',
                pointRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'bottom', labels: { font: { size: 11 } } }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    suggestedMin: 60,
                    suggestedMax: 100,
                    ticks: { stepSize: 10, font: { size: 9 }, callback: v => v + '%' },
                    pointLabels: { font: { size: 11, weight: '600' } }
                }
            }
        }
    });

    // ---------- 4. Distribución de niveles de riesgo ----------
    makeChart('riskDistChart', {
        type: 'doughnut',
        data: {
            labels: ['Bajo riesgo', 'Riesgo medio', 'Alto riesgo'],
            datasets: [{
                data: [62, 26, 12],
                backgroundColor: [
                    'rgba(34, 197, 94, 0.9)',
                    'rgba(250, 204, 21, 0.9)',
                    'rgba(239, 68, 68, 0.9)'
                ],
                borderColor: '#fff',
                borderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '60%',
            plugins: {
                legend: { position: 'bottom', labels: { font: { size: 12 } } },
                tooltip: { callbacks: { label: ctx => ctx.label + ': ' + ctx.parsed + '%' } }
            }
        }
    });
}
