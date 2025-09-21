const express = require('express');
const http = require('http');
const robotRoutes = require('./routes/robotRoutes');
const { initWebSocket } = require('./services/wsService');

const app = express();
const server = http.createServer(app);
const port = 4000;

// Middleware
app.use(express.json());

// Routes
app.use('/api/robots', robotRoutes);

server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});

// WebSocket init
initWebSocket(server);
