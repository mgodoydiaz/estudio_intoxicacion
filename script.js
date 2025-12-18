document.addEventListener("DOMContentLoaded", () => {
    Chart.defaults.font.family = "'Roboto', sans-serif";
    Chart.defaults.font.size = 10;
    const commonOpts = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } };
    const pieOpts = { ...commonOpts, plugins: { legend: { position: 'right', labels: { boxWidth: 8 } } } };

    // 1. Barras
    new Chart(document.getElementById('c1'), {
        type: 'bar',
        data: {
            labels: ['Alcohol', 'Cocaína', 'Clonazepam', 'Quetiapina', 'Paracetamol'],
            datasets: [{ data: [14.7, 11.4, 8.7, 6.7, 6.2], backgroundColor: ['#3498db', '#e74c3c', '#9b59b6', '#34495e', '#2ecc71'] }]
        },
        options: { ...commonOpts, indexAxis: 'y' }
    });

    // 2. Dona
    new Chart(document.getElementById('c2'), {
        type: 'doughnut',
        data: {
            labels: ['Drogas', 'Ansiolít.', 'Alcohol', 'Analgés.', 'Otros'],
            datasets: [{ data: [16.6, 16.0, 14.5, 11.4, 41.5], backgroundColor: ['#e74c3c', '#9b59b6', '#3498db', '#2ecc71', '#bdc3c7'] }]
        },
        options: pieOpts
    });

    // 3. Suicida
    new Chart(document.getElementById('c3'), {
        type: 'pie',
        data: {
            labels: ['Ansiol.', 'Analg.', 'Antidep.', 'Antipsic.'],
            datasets: [{ data: [22, 18, 14, 12], backgroundColor: ['#9b59b6', '#2ecc71', '#f1c40f', '#34495e'] }]
        },
        options: pieOpts
    });

    // 4. Accidental
    new Chart(document.getElementById('c4'), {
        type: 'pie',
        data: {
            labels: ['Drogas', 'Alcohol', 'Ansiol.', 'Indust.'],
            datasets: [{ data: [30.6, 24.0, 9.7, 7.0], backgroundColor: ['#e74c3c', '#3498db', '#9b59b6', '#95a5a6'] }]
        },
        options: pieOpts
    });
});
