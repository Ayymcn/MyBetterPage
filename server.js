var http = require("http");
const port = 8080; 


const mainPageHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Better Page - Practice App</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #e9ecef;
            color: #495057;
            margin: 0;
            padding: 50px;
            text-align: center;
        }
        .container {
            background: white;
            padding: 30px 50px;
            border-radius: 12px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            max-width: 600px;
            margin: 0 auto;
        }
        h1 {
            color: #007bff;
            border-bottom: 3px solid #007bff;
            padding-bottom: 15px;
            margin-bottom: 20px;
        }
        h2 {
            color: #6c757d;
            font-weight: 300;
        }
        p {
            line-height: 1.7;
            font-size: 1.1em;
        }
        .footer {
            margin-top: 30px;
            font-size: 0.9em;
            color: #adb5bd;
        }
        .button {
            display: inline-block;
            background-color: #28a745;
            color: white;
            padding: 10px 20px;
            text-decoration: none;
            border-radius: 5px;
            margin-top: 20px;
            transition: background-color 0.3s;
        }
        .button:hover {
            background-color: #218838;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Welcome to MyBetterPage!</h1>
        <h2>A New Home for Web Practice</h2>
        <p>This application demonstrates advanced routing and style, built entirely with Node.js and the 'http' module. It's cleaner, faster, and more engaging!</p>
        <p>It’s important to practice the full development cycle: Local Coding -- Git Commit -- GitHub Push -- VM Pull --Server Restart.</p>
        <a href="/status" class="button">Check Server Status</a>
    </div>
    <p class="footer">Running on port ${port} - Deployment Practice Task</p>
</body>
</html>
`;


const statusPageHtml = `
<!DOCTYPE html>
<html>
<head>
    <title>Status - MyBetterPage</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; }
        h1 { color: #28a745; }
        .back-link { margin-top: 20px; display: block; }
    </style>
</head>
<body>
    <h1>Application Status: ONLINE</h1>
    <p>This is a custom route created to practice making changes and deploying them!</p>
    <a href="/" class="back-link">Go back to the main page</a>
</body>
</html>
`;



http.createServer(function(req, res) {
    
    console.log(`Requested URL: ${req.url}`);

    if (req.url === '/') {
        // 1. Main page path
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(mainPageHtml);
        
    } else if (req.url === '/status') {
        // 2. New status page path
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(statusPageHtml);
        
    } else {
        // 3. Rest non-existing pages (404)
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("404 Not Found. Use / or /status");
    }

}).listen(port, function() {
    console.log(`MyBetterPage server is running on port ${port}. Visit http://localhost:${port}`);
});