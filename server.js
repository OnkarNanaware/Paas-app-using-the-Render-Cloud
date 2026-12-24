const express = require('express');

const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>My Node.js Project</title>
            <style>
                body {
                    font-family: Arial;
                    text-align: center;
                    background: #e0f2fe;
                    padding: 50px;
                }

                .card {
                    background: white;
                    padding: 40px;
                    max-width: 500px;
                    margin: auto;
                    border-radius: 15px;
                    box-shadow: 0 4px 15px #999;
                }

                h1 {
                    color: #2563eb;
                }

                p {
                    font-size: 20px;
                }
            </style>
        </head>

        <body>
            <div class="card">
                <h1>Welcome to Node.js!</h1>

                <h2>Student Information</h2>

                <p><b>Name:</b> Onkar Nanaware</p>
                <p><b>Roll No:</b> 33346</p>
                <p><b>Subject:</b> CCV</p>
                <p><b>Batch:</b> L11</p>

                <h2>Node.js Deployment Successful!</h2>

                <p>My first application hosted on Render.</p>
            </div>
        </body>
        </html>
    `);
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
