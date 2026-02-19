let chart;
let priceHistory = [];
let timeLabels = [];
let interval;

const API_KEY = "YOUR_API_KEY";

function loadStock() {
    const symbol = document.getElementById("symbol").value.toUpperCase();
    document.getElementById("stockName").innerText = symbol;

    if (interval) clearInterval(interval);

    fetchStock(symbol);
    interval = setInterval(() => fetchStock(symbol), 10000); // Poll every 10 seconds
}

function fetchStock(symbol) {
    fetch(`https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${API_KEY}`)
        .then(response => response.json())
        .then(data => {
            const quote = data["Global Quote"];
            if (!quote) return;

            const price = parseFloat(quote["05. price"]);
            const time = new Date().toLocaleTimeString();

            document.getElementById("price").innerText = "$" + price;
            document.getElementById("time").innerText = time;

            updateChart(price, time);
        })
        .catch(err => console.log(err));
}

function updateChart(price, time) {
    priceHistory.push(price);
    timeLabels.push(time);

    if (priceHistory.length > 20) {
        priceHistory.shift();
        timeLabels.shift();
    }

    if (!chart) {
        const ctx = document.getElementById("stockChart").getContext("2d");
        chart = new Chart(ctx, {
            type: "line",
            data: {
                labels: timeLabels,
                datasets: [{
                    label: "Stock Price",
                    data: priceHistory,
                    borderColor: "blue",
                    fill: false
                }]
            }
        });
    } else {
        chart.data.labels = timeLabels;
        chart.data.datasets[0].data = priceHistory;
        chart.update();
    }
}
