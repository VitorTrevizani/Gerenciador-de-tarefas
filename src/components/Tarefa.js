
const Tarefa = ({ toDo, removeTodo, completeTodo }) => {
    return (
      <div className='to-do' style={{textDecoration: toDo.isCompleted? "line-through" : ""}}>
            <div className='conteudo'>
               <p>{toDo.text}</p>
            </div>
            <div className="estados">
               <input id="completar" type="checkbox"  onClick={() => completeTodo(toDo.id)}/>
               <button id="excluir" onClick={() => removeTodo(toDo.id)}>Excluir</button>
            </div>
      </div>
    )
}

export default Tarefa