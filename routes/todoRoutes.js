const express = require('express');
const router = express.Router();

let todos = [
    { id: 1, title: "Baby sitting", description: "Feed Ms Sophie & Pearl", completed: true },
    { id: 2, title: "House chores", description: "Bath Ms Sophie & Pearl", completed: false },
    { id: 3, title: "Build a CRUD server", description: "Read a book on CRUD", completed: true },
    { id: 4, title: "Inhouse exercize", description: "Do cardio and strength training", completed: false }
];

//GET all todos
router.get('/', (req, res) => {
    res.status(200).json(todos);
});

//GET a single todo by id
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find(t => t.id === id);
    if (!todo) {
        return res.status(404).json({ message: 'Todo not found' });
    }
    res.status(200).json(todo);
});

//POST a new todo
router.post('/', (req, res) => {
    const { title, description, completed } = req.body;
    if (!title || !description) {
        return res.status(400).json({ message: 'Title and description are required' });
    }
    const newTodo = {
        id: todos.length + 1, title, description, completed
    };
    todos.push(newTodo);
    res.status(201).json(newTodo);
});

//PUT update a todo by id
router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find(t => t.id === id);
    if (!todo) {
        return res.status(404).json({ message: 'Todo not found' });
    }
    const { title, description, completed } = req.body;
    if (!title || !description) {
        return res.status(400).json({ message: 'Title and description are required' });
    }
    todo.title = title;
    todo.description = description;
    todo.completed = completed;
    res.status(200).json(todo);
});

//DELETE a todo by id
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = todos.findIndex(t => t.id === id);
    if (index === -1) {
        return res.status(404).json({ message: 'Todo not found' });
    }
    todos.splice(index, 1);
    res.status(200).json({ message: 'Todo deleted successfully' });
});

//Export the app
module.exports = router;
