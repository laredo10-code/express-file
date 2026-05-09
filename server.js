const express = require('express');
const app = express();
app.use(express.json());
const studentInfo = [
 { name: 'John Doe', age: 20, grade: 'A' },
 { name: 'Jane Smith', age: 22, grade: 'B' },
 { name: 'Michael Johnson', age: 19, grade: 'A' },
 { name: 'Emily Davis', age: 21, grade: 'C' }
];
app.get('/all-data', (req, res) => {
    res.json(studentInfo);
});
app.get('/', (req, res) => {
 res.send('Hello World! Welcome to Express.js!');
});
app.get('/about', (req, res) =>{
 res.send('This is the about page')
});
 app.get('/contact', (req, res) => {
 res.send('This is the contact page')
});
app.get(`/signup`, (req, res) => {
 res.send('This is the signup page')
});
app.listen(3000, () => {
 console.log('Server is running on port 3000');
});