import { useState } from 'react';

const Todoform = ({ addTodo }) => {

    const [value, setValue] = useState("");
    
    const handleSubmit = (e) => {
        e.preventDefault()
        if(!value) return;
        addTodo(value);
        setValue("");
    }

    return <div className="todo-form">
       <h2>Criar tarefa:</h2>
       <form onSubmit={handleSubmit}>
           <input type="text" value={value} placeholder="Digite o título" onChange={(e) => setValue(e.target.value)}/>
           <button type="submit">Criar</button>
       </form>
    </div>;
}

export default Todoform