const express = require('express');

const app = express(); const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => { res.send(` <!DOCTYPE html> <html lang="en"> <head> <meta charset="UTF-8"> <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>PaaS Demonstration | Render</title>

    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: Arial, sans-serif;
        }

        body {
            background: #f1f5f9;
            color: #1e293b;
        }

        header {
            background: linear-gradient(135deg, #111827, #2563eb);
            color: white;
            text-align: center;
            padding: 65px 20px;
        }

        header h1 {
            font-size: 36px;
            margin-bottom: 15px;
        }

        header p {
            font-size: 18px;
        }

        .container {
            max-width: 1000px;
            margin: 35px auto;
            padding: 20px;
        }

        .card {
            background: white;
            padding: 30px;
            margin-bottom: 25px;
            border-radius: 12px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }

        h2 {
            color: #2563eb;
            margin-bottom: 20px;
        }

        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
        }

        .item {
            background: #eff6ff;
            padding: 20px;
            border-radius: 8px;
        }

        .item h3 {
            color: #64748b;
            font-size: 14px;
            margin-bottom: 10px;
        }

        .item p {
            font-size: 20px;
            font-weight: bold;
            color: #1e40af;
        }

        .service {
            background: #f8fafc;
            padding: 20px;
            margin: 12px 0;
            border-left: 4px solid #2563eb;
            border-radius: 8px;
        }

        .status {
            background: #dcfce7;
            color: #166534;
            text-align: center;
            padding: 20px;
            border-radius: 8px;
            font-weight: bold;
        }

        footer {
            background: #111827;
            color: white;
            text-align: center;
            padding: 25px;
            line-height: 2;
        }

        @media(max-width: 600px) {
            header h1 {
                font-size: 27px;
            }
        }
    </style>
</head>

<body>

    <header>
        <h1>☁ Welcome to PaaS Cloud Platform</h1>
        <p>Platform as a Service Demonstration Using Render</p>
    </header>

    <div class="container">

        <section class="card">
            <h2>Student Information</h2>

            <div class="grid">
                <div class="item">
                    <h3>Student Name</h3>
                    <p>Onkar Nanaware</p>
                </div>

                <div class="item">
                    <h3>Roll Number</h3>
                    <p>33346</p>
                </div>

                <div class="item">
                    <h3>Subject</h3>
                    <p>CCV</p>
                </div>

                <div class="item">
                    <h3>Batch</h3>
                    <p>L11</p>
                </div>
            </div>
        </section>

        <section class="card">
            <h2>What is PaaS?</h2>

            <p>
                Platform as a Service (PaaS) is a cloud computing
                model that provides a ready-to-use platform for
                developing, running and deploying applications
                without managing the underlying infrastructure.
            </p>

            <br>

            <p>
                In this practical, a Node.js web application is
                deployed on Render, which provides the application
                hosting environment and manages the server
                infrastructure.
            </p>
        </section>

        <section class="card">
            <h2>Render PaaS Features</h2>

            <div class="service">
                <h3>🚀 Application Deployment</h3>
                <p>Deploy Node.js applications directly from GitHub.</p>
            </div>

            <div class="service">
                <h3>⚙️ Managed Infrastructure</h3>
                <p>Render manages the underlying server infrastructure.</p>
            </div>

            <div class="service">
                <h3>🔄 Automatic Deployment</h3>
                <p>Deploy updated code automatically when connected to GitHub.</p>
            </div>

            <div class="service">
                <h3>🌐 Web Hosting</h3>
                <p>Access your application through a public web URL.</p>
            </div>
        </section>

        <section class="card">
            <h2>Deployment Information</h2>

            <div class="status">
                ✓ Node.js Application Running
                <br><br>
                ✓ Platform: Render
                <br><br>
                ✓ Cloud Model: Platform as a Service (PaaS)
            </div>
        </section>

    </div>

    <footer>
        <p>CCV Practical Demonstration | Batch L11</p>
        <p>Developed by Onkar Nanaware | Roll No. 33346</p>
        <p>Hosted on Render Cloud Platform</p>
    </footer>

</body>
</html>
`);


});

app.listen(PORT, '0.0.0.0', () => { console.log(PaaS application running on port ${PORT}); });