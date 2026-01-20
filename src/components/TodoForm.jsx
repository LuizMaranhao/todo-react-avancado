import { useState, useContext } from "react";
import { TodoContext } from "../context/TodoContext";

const TodoForm = () => {
  // Estado local apenas para o texto do input
  const [value, setValue] = useState("");
  
  // Pegamos a função de adicionar do nosso contexto global
  const { addTodo } = useContext(TodoContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return; // Evita adicionar tarefas vazias
    
    addTodo(value); // Chama a função global
    setValue(""); // Limpa o campo após adicionar
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="O que precisa ser feito?"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit">Adicionar</button>
    </form>
  );
};

export default TodoForm;