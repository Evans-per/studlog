const express = require('express');
const path = require('path');

const app = express();
const PORT = 3001;

// Middleware to parse form data from req.body
app.use(express.urlencoded({ extended: true }));

// Serve static files from public folder
app.use(express.static(path.join(__dirname, 'public')));

// Route to handle form submission
app.post('/submit', (req, res) => {
    const { studentName, email, rollNumber, branch, year, semester, division } = req.body;
    
    // HTML response displaying submitted information
    const htmlResponse = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Submission Successful</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                
                body {
                    font-family: Arial, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    min-height: 100vh;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    padding: 20px;
                }
                
                .container {
                    background: white;
                    padding: 40px;
                    border-radius: 10px;
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
                    width: 100%;
                    max-width: 500px;
                }
                
                .header {
                    text-align: center;
                    margin-bottom: 30px;
                }
                
                .header h1 {
                    color: #28a745;
                    margin-bottom: 5px;
                }
                
                .header p {
                    color: #666;
                    font-size: 14px;
                }
                
                .info-group {
                    background: #f8f9fa;
                    padding: 15px;
                    margin-bottom: 15px;
                    border-radius: 5px;
                    border-left: 4px solid #667eea;
                }
                
                .info-label {
                    color: #666;
                    font-size: 12px;
                    text-transform: uppercase;
                    font-weight: bold;
                    margin-bottom: 5px;
                }
                
                .info-value {
                    color: #333;
                    font-size: 16px;
                    font-weight: bold;
                }
                
                .button-group {
                    display: flex;
                    gap: 10px;
                }
                
                button {
                    flex: 1;
                    padding: 12px;
                    border: none;
                    border-radius: 5px;
                    font-size: 14px;
                    font-weight: bold;
                    cursor: pointer;
                    transition: transform 0.2s, box-shadow 0.2s;
                    text-decoration: none;
                    display: inline-block;
                    text-align: center;
                }
                
                .btn-primary {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                }
                
                .btn-primary:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
                }
                
                .btn-secondary {
                    background: #f0f0f0;
                    color: #333;
                    border: 2px solid #ddd;
                }
                
                .btn-secondary:hover {
                    background: #e0e0e0;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>✓ Submission Successful</h1>
                    <p>Fr. Conceicao Rodrigues College of Engineering</p>
                </div>
                
                <div class="info-group">
                    <div class="info-label">Student Name</div>
                    <div class="info-value">${studentName}</div>
                </div>
                
                <div class="info-group">
                    <div class="info-label">Email Address</div>
                    <div class="info-value">${email}</div>
                </div>
                
                <div class="info-group">
                    <div class="info-label">Roll Number</div>
                    <div class="info-value">${rollNumber}</div>
                </div>
                
                <div class="info-group">
                    <div class="info-label">Branch</div>
                    <div class="info-value">${branch}</div>
                </div>
                
                <div class="info-group">
                    <div class="info-label">Year</div>
                    <div class="info-value">${year}</div>
                </div>
                
                <div class="info-group">
                    <div class="info-label">Semester</div>
                    <div class="info-value">${semester}</div>
                </div>
                
                <div class="info-group">
                    <div class="info-label">Division</div>
                    <div class="info-value">${division}</div>
                </div>
                
                <div class="button-group">
                    <button class="btn-secondary" onclick="window.history.back()">← Back</button>
                    <button class="btn-primary" onclick="window.location.href='/'">New Submission</button>
                </div>
            </div>
        </body>
        </html>
    `;
    
    res.send(htmlResponse);
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Press Ctrl+C to stop the server');
});
