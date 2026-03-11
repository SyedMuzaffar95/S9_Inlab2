import React, { useState } from 'react';
import './TodoInput.css';

const TodoInput = ({ onAddTodo }) => {
    const [task, setTask] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (task.trim()) {
            onAddTodo(task);
            setTask('');
        }
    };

    return (
        <div className="todo-input-container">
            <form onSubmit={handleSubmit} className="todo-form">
                <input
                    type="text"
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                    placeholder="What needs to be done?"
                    className="todo-input"
                />
                <button type="submit" className="todo-add-btn">
                    Add Task
                </button>
            </form>
        </div>
    );
};

export default TodoInput;
