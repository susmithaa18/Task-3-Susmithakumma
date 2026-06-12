const express = require('express');
const fs = require('fs');

const app = express();
app.use(express.json());

const FILE = 'students.json';

// READ
app.get('/students', (req, res) => {
    const data = JSON.parse(fs.readFileSync(FILE));
    res.json(data);
});

// CREATE
app.post('/students', (req, res) => {
    const students = JSON.parse(fs.readFileSync(FILE));

    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        course: req.body.course
    };

    students.push(newStudent);

    fs.writeFileSync(FILE, JSON.stringify(students, null, 2));

    res.json({
        message: 'Student Added',
        student: newStudent
    });
});

// UPDATE
app.put('/students/:id', (req, res) => {
    let students = JSON.parse(fs.readFileSync(FILE));

    students = students.map(student =>
        student.id == req.params.id
            ? { ...student, name: req.body.name, course: req.body.course }
            : student
    );

    fs.writeFileSync(FILE, JSON.stringify(students, null, 2));

    res.json({ message: 'Student Updated' });
});

// DELETE
app.delete('/students/:id', (req, res) => {
    let students = JSON.parse(fs.readFileSync(FILE));

    students = students.filter(
        student => student.id != req.params.id
    );

    fs.writeFileSync(FILE, JSON.stringify(students, null, 2));

    res.json({ message: 'Student Deleted' });
});

app.listen(3000, () => {
    console.log('Database Integration Project Running');
});