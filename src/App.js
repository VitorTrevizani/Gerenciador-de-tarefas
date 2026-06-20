import Tarefa from './components/Tarefa';
import { useState } from "react";
import Todoform from './components/Todoform';
import Search from './components/Search'
import Filter from './components/Filter';

function App() {

   const [todos, setTodos] = useState([])

   const [search, setSearch] = useState("");

   const [filter, setFilter] = useState("All");

   const addTodo = (text) => {
        const newTodos = [...todos, {
            id: Math.floor(Math.random() * 10000),
            text, 
            isCompleted: false
        }]

        setTodos(newTodos);
   }

   const removeTodo = (id) => {
        const newTodos = [...todos]
        const filteredTodos = newTodos.filter(todo => todo.id != id? todo : null)

        setTodos(filteredTodos);
   }

   const completeTodo = (id) => {
        const newTodos = [...todos]
        newTodos.map((todo) => todo.id == id? todo.isCompleted = !todo.isCompleted : todo)
        setTodos(newTodos)
   }

  return (
     <div className='app'>
         <h1>Gerenciador de Tarefas</h1>      
          <Todoform addTodo={addTodo}/>
          <Search search={search} setSearch={setSearch}/>
          <Filter filter={filter} setFilter={setFilter}/>
         <div className='gerenciador-de-tarefas'>
             {todos
             .filter((toDo) => filter === "All"? true : filter === "Completed" ? toDo.isCompleted : !toDo.isCompleted)
             .filter((toDo) => toDo.text.toLocaleLowerCase().includes(search.toLocaleLowerCase()))
             .map((toDo) => (
                  <Tarefa key={toDo.id} toDo={toDo} removeTodo={removeTodo} completeTodo={completeTodo}/>
             ))}
         </div>
     </div>
  );
}

export default App;
