
import './TodoCounter.css'
import { TodoContext } from '../TodoContext';
import React from 'react';

function TodoCounter() {

    const { totalTodos, completedTodos } = React.useContext(TodoContext);
    return (
        <h1 className="TodoCounter">
            <span>Has completado <span>{completedTodos}</span> de <span>{totalTodos}</span> tareas</span>
        </h1>
    )
}

export { TodoCounter }
