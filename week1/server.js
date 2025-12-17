require("dotenv").config();
let http = require("http");
const PORT = process.env.PORT;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/html" });

  function isMobile(userAgent) {
    const mobileRegex =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
    return mobileRegex.test(userAgent);
  }

  function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  }

  // Initial values for server-side render
  const now = new Date();
  const greeting = getGreeting();
  const dateOptions = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const timeOptions = {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  };
  // IMPORTANT: These are the initial values. The client-side script will update them.
  const initialFormattedDate = now.toLocaleDateString("en-US", dateOptions);
  const initialFormattedTime = now.toLocaleTimeString("en-US", timeOptions);

  const userAgent = req.headers["user-agent"] || "";
  const deviceType = isMobile(userAgent)
    ? "Mobile - Hope say na iPhone"
    : "Desktop - Hope say na Mac";

  const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Node.js Server</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          max-width: 800px;
          margin: 50px auto;
          padding: 20px;
          background: #f5f5f5;
        }
        .container {
          background: white;
          padding: 30px;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        h1 { color: #333; margin-bottom: 5px; }
        .greeting {
          font-size: 24px;
          color: #666;
          margin-bottom: 20px;
        }
        .datetime {
          background: #f3e5f5;
          padding: 15px;
          border-radius: 4px;
          margin-top: 20px;
          font-size: 16px;
        }
        .info { 
          background: #e3f2fd;
          padding: 15px;
          border-radius: 4px;
          margin-top: 20px;
        }
        .device {
          background: ${isMobile(userAgent) ? "#fff3e0" : "#e8f5e9"};
          padding: 15px;
          border-radius: 4px;
          margin-top: 20px;
          font-size: 18px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>${greeting}! 👋</h1>
        <p class="greeting">Welcome to the Node.js server built by Valentine</p>
        
        <div class="datetime">
          📅 <strong>Date:</strong> <span id="date">${initialFormattedDate}</span><br>
          🕐 <strong>Time:</strong> <span id="time">${initialFormattedTime}</span>
        </div>
        <div class="device">
          <strong>Device Type:</strong> ${deviceType}
        </div>
        <div class="info">
          <strong>Request URL:</strong> ${req.url}<br>
          <strong>Request Method:</strong> ${req.method}<br>
          <strong>Server Port:</strong> ${PORT}
        </div>
      </div>

      <script>
        function updateTime() {
          const now = new Date();
          
          const timeOptions = { 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit',
            hour12: true
          };
          const dateOptions = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          };
          
          // Check if the elements exist before trying to update them
          const timeElement = document.getElementById('time');
          const dateElement = document.getElementById('date');

          if (timeElement) {
            timeElement.textContent = now.toLocaleTimeString('en-US', timeOptions);
          }
          if (dateElement) {
            dateElement.textContent = now.toLocaleDateString('en-US', dateOptions);
          }
        }

        // Run once immediately to ensure the initial greeting matches the client time
        // and then run every second for live update
        updateTime(); 
        setInterval(updateTime, 1000);
      </script>
    </body>
    </html>
  `;
  res.end(html);
});

server.listen(PORT, () => {
  console.log(`Server is running at PORT ${PORT}`);
});
