const express = require('express');
const app = express();

app.use(express.json());

const API_PATH = '/api/v1';

// 1. Home controller
const homeController = (req, res) => {
    res.json({
        message: 'Welcome to Express API',
        endpoints: [
            `${API_PATH}/`,
            `${API_PATH}/about`,
            `${API_PATH}/contact`,
            `${API_PATH}/time`,
            `${API_PATH}/echo`
        ]
    });
};

// 2. About controller  
const aboutController = (req, res) => {
    res.json({
        name: 'Express MVC API',
        description: 'Backend server using Express.js',
        author: 'Your Name'
    });
};

// 3. Contact controller
const contactController = (req, res) => {
    res.json({
        email: 'contact@example.com',
        phone: '123-456-7890'
    });
};

// 4. Time controller (dynamic data)
const timeController = (req, res) => {
    const now = new Date();
    let greeting;
    if (now.getHours() < 12) greeting = 'Good morning';
    else if (now.getHours() < 18) greeting = 'Good afternoon';
    else greeting = 'Good evening';
    
    res.json({
        greeting: greeting,
        time: now.toISOString(),
        localTime: now.toLocaleTimeString()
    });
};

// 5. Echo controller (POST request)
const echoController = (req, res) => {
    if (!req.body) {
        return res.status(400).json({ error: 'No data received' });
    }
    res.json({
        received: req.body,
        timestamp: new Date().toISOString()
    });
};

// Routes
app.get(`${API_PATH}/`, homeController);
app.get(`${API_PATH}/about`, aboutController);
app.get(`${API_PATH}/contact`, contactController);
app.get(`${API_PATH}/time`, timeController);
app.post(`${API_PATH}/echo`, echoController);

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});