// let riskChart = null; // global variable for chart

// document.getElementById('healthForm').addEventListener('submit', function(event) {
//     event.preventDefault();
    
//     const data = {
//         pregnancies: parseInt(document.getElementById('pregnancies').value),
//         glucose: parseInt(document.getElementById('glucose').value),
//         bloodPressure: parseInt(document.getElementById('bloodPressure').value),
//         skinThickness: parseInt(document.getElementById('skinThickness').value),
//         insulin: parseInt(document.getElementById('insulin').value),
//         bmi: parseFloat(document.getElementById('bmi').value),
//         diabetesPedigree: parseFloat(document.getElementById('diabetesPedigree').value),
//         age: parseInt(document.getElementById('age').value)
//     };
    
//     fetch('http://127.0.0.1:5000/predict', {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify(data)
//     })
//     .then(response => response.json())
//     .then(result => {
//         const probability = parseFloat(result.probability.replace('%',''));

//         if (result.result === "High Risk") {
//             document.getElementById('result').innerHTML = `
//                 <div style="color:red; font-weight:bold; text-align:center;">
//                     ⚠️ Prediction: ${result.result}<br>
//                     Probability: ${result.probability}
//                 </div>
//                 <div style="margin-top:15px; color:#333; text-align:left;">
//                     <h3>Next Steps:</h3>
//                     <ul>
//                         <li>Consult a doctor immediately for further tests.</li>
//                         <li>Monitor your blood sugar levels regularly.</li>
//                         <li>Adopt a balanced diet and regular exercise.</li>
//                         <li>Avoid smoking and reduce stress.</li>
//                     </ul>
//                 </div>
//             `;
//         } else {
//             document.getElementById('result').innerHTML = `
//                 <div style="color:green; font-weight:bold; text-align:center;">
//                     ✅ Prediction: ${result.result}<br>
//                     Probability: ${result.probability}
//                 </div>
//                 <p style="text-align:center; color:#555;">
//                     Keep maintaining a healthy lifestyle! 🍎🏃‍♀️
//                 </p>
//             `;
//         }

//         // Draw probability chart
//         const ctx = document.getElementById('riskChart').getContext('2d');
//         if (riskChart) {
//             riskChart.destroy(); // clear old chart
//         }
//         riskChart = new Chart(ctx, {
//             type: 'doughnut',
//             data: {
//                 labels: ['Diabetes Risk', 'Safe'],
//                 datasets: [{
//                     data: [probability, 100 - probability],
//                     backgroundColor: ['#e74c3c', '#2ecc71'],
//                 }]
//             },
//             options: {
//                 responsive: true,
//                 plugins: {
//                     legend: {
//                         position: 'bottom',
//                     }
//                 }
//             }
//         });
//     })
//     .catch(error => {
//         console.error('Error:', error);
//         document.getElementById('result').innerHTML = 'Error making prediction.';
//     });
// });





let riskChart = null; // global variable for chart

document.getElementById('healthForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const data = {
        pregnancies: parseInt(document.getElementById('pregnancies').value),
        glucose: parseInt(document.getElementById('glucose').value),
        bloodPressure: parseInt(document.getElementById('bloodPressure').value),
        skinThickness: parseInt(document.getElementById('skinThickness').value),
        insulin: parseInt(document.getElementById('insulin').value),
        bmi: parseFloat(document.getElementById('bmi').value),
        diabetesPedigree: parseFloat(document.getElementById('diabetesPedigree').value),
        age: parseInt(document.getElementById('age').value)
    };
    
    fetch('http://127.0.0.1:5000/predict', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(result => {
        const probability = parseFloat(result.probability.replace('%',''));
        const safePercent = 100 - probability;

        // Prediction messages
        if (result.result === "High Risk") {
            document.getElementById('result').innerHTML = `
                <div style="color:red; font-weight:bold; text-align:center;">
                    ⚠️ Prediction: ${result.result}<br>
                    Probability: ${result.probability}
                </div>
                <div style="margin-top:15px; color:#333; text-align:left;">
                    <h3>Next Steps:</h3>
                    <ul>
                        <li>Consult a doctor immediately for further tests.</li>
                        <li>Monitor your blood sugar levels regularly.</li>
                        <li>Adopt a balanced diet and regular exercise.</li>
                        <li>Avoid smoking and reduce stress.</li>
                    </ul>
                </div>
            `;
        } else {
            document.getElementById('result').innerHTML = `
                <div style="color:green; font-weight:bold; text-align:center;">
                    ✅ Prediction: ${result.result}<br>
                    Probability: ${result.probability}
                </div>
                <p style="text-align:center; color:#555;">
                    Keep maintaining a healthy lifestyle! 🍎🏃‍♀️
                </p>
            `;
        }

        // Draw doughnut chart with text inside
        const ctx = document.getElementById('riskChart').getContext('2d');
        if (riskChart) {
            riskChart.destroy();
        }

        riskChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: [' Risk', 'Safe'],
                datasets: [{
                    data: [probability, safePercent],
                    backgroundColor: ['#e74c3c', '#2ecc71'], // red = risk, green = safe
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { position: 'bottom' },
                    tooltip: { enabled: true },
                    // Custom text plugin to show probability inside chart
                    beforeDraw: (chart) => {
                        const width = chart.width;
                        const height = chart.height;
                        const ctx = chart.ctx;
                        ctx.restore();
                        const fontSize = (height / 114).toFixed(2);
                        ctx.font = `${fontSize}em sans-serif`;
                        ctx.textBaseline = "middle";

                        const text = `Risk: ${probability}%\nSafe: ${safePercent}%`;
                        ctx.fillStyle = "#111";
                        ctx.textAlign = "center";
                        ctx.fillText(`Risk: ${probability}%`, width / 2, height / 2 - 10);
                        ctx.fillText(`Safe: ${safePercent}%`, width / 2, height / 2 + 10);
                        ctx.save();
                    }
                }
            },
        });
    })
    .catch(error => {
        console.error('Error:', error);
        document.getElementById('result').innerHTML = 'Error making prediction.';
    });
});
