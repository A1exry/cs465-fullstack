const mongoose = require('mongoose');
const readLine = require('readline');

// Default MongoDB connection string
let dbURL = 'mongodb://127.0.0.1/travlr';

// Use environment variable if in production
if (process.env.NODE_ENV === 'production') {
    dbURL = process.env.DB_HOST || process.env.MONGODB_URI;
}

// Function to establish MongoDB connection
const connect = () => {
    console.log(`Attempting to connect to MongoDB at ${dbURL}`);
    setTimeout(() => {
        mongoose.connect(dbURL, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
    }, 1000);
};

// Connection event handlers
mongoose.connection.on('connected', () => {
    console.log(`Mongoose connected to ${dbURL}`);
});

mongoose.connection.on('error', err => {
    console.log('Mongoose connection error:', err);
    return connect(); // Retry connection
});

mongoose.connection.on('disconnected', () => {
    console.log('Mongoose disconnected');
});

// Handle SIGINT on Windows (Ctrl+C)
if (process.platform === 'win32') {
    const rl = readLine.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    rl.on('SIGINT', () => {
        process.emit("SIGINT");
    });
}

// Graceful shutdown for various termination signals
const gracefulShutdown = (msg, callback) => {
    mongoose.connection.close(() => {
        console.log(`Mongoose disconnected through ${msg}`);
        callback();
    });
};

process.once('SIGUSR2', () => {
    gracefulShutdown('nodemon restart', () => {
        process.kill(process.pid, 'SIGUSR2');
    });
});

process.on('SIGINT', () => {
    gracefulShutdown('app termination', () => {
        process.exit(0);
    });
});

process.on('SIGTERM', () => {
    gracefulShutdown('Heroku app shutdown', () => {
        process.exit(0);
    });
});

// Kick off initial connection
connect();

// Register the trips schema
require('./travlr');