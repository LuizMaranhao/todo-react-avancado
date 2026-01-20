import { useContext, useState, useMemo } from "react";
import { TodoContext } from "../context/TodoContext";
import TodoItem from "./TodoItem"; // Vamos criar este a seguir

const TodoList = () => {
  // Pegamos os dados do contexto global
  const { todos } = useContext(TodoContext);
  
  // Estado local apenas para controlar qual filtro está ativo
  const [filtro, setFiltro] = useState("todas");

  // APLICAÇÃO DO MEMOIZATION:
  // Filtramos a lista apenas quando 'todos' ou 'filtro' mudarem
  const tarefasFiltradas = useMemo(() => {
    console.log("Filtrando tarefas..."); // Para você ver a performance no console
    if (filtro === "concluidas") return todos.filter((t) => t.completed);
    if (filtro === "pendentes") return todos.filter((t) => !t.completed);
    return todos;
  }, [todos, filtro]);

  return (
    <div className="todo-list-container">
      {/* Botões de Filtro */}
      <div className="filters">
        <button onClick={() => setFiltro("todas")}>Todas</button>
        <button onClick={() => setFiltro("pendentes")}>Pendentes</button>
        <button onClick={() => setFiltro("concluidas")}>Concluídas</button>
      </div>

      {/* Renderização da Lista */}
      <ul className="todo-list">
        {tarefasFiltradas.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
    </div>
  );
};

export default TodoList;