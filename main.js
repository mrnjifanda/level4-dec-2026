const mongoose = require('mongoose');

const app = require('./src/app');

const port = Number(process.env.PORT) || 3000;
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/course_management';

async function start() {
    await mongoose.connect(mongoUri);
    app.listen(port, () => {
        console.log(`Application listening on http://localhost:${port}`);
    });
}

start().catch(error => {
    console.error('Unable to start the application:', error);
    process.exitCode = 1;
});
