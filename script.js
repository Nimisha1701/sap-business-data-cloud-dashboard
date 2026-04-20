const salesData = {
    2022: [1000, 1500, 2000, 1800],
    2023: [1200, 1800, 2500, 2200],
    2024: [1500, 2000, 3000, 2700]
};

const ctx1 = document.getElementById('salesChart').getContext('2d');
const ctx2 = document.getElementById('productChart').getContext('2d');

/* Revenue Chart */
let salesChart = new Chart(ctx1, {
    type: 'line',
    data: {
        labels: ['Q1', 'Q2', 'Q3', 'Q4'],
        datasets: [{
            label: 'Revenue',
            data: salesData[2024],
            borderColor: '#3b82f6',
            fill: false,
            tension: 0.4
        }]
    }
});

/* Product Chart */
let productChart = new Chart(ctx2, {
    type: 'doughnut',
    data: {
        labels: ['Product A', 'Product B', 'Product C'],
        datasets: [{
            data: [40, 30, 30],
            backgroundColor: ['#3b82f6', '#10b981', '#f59e0b']
        }]
    }
});

/* Filter */
document.getElementById('yearFilter').addEventListener('change', function () {
    let year = this.value;
    salesChart.data.datasets[0].data = salesData[year];
    salesChart.update();
});