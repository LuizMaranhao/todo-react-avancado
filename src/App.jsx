import { TodoProvider } from "./context/TodoContext";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./styles/main.scss";

function App() {
  return (
    <TodoProvider>
      <div className="app-container">
        <h1>Minhas Tarefas Avançadas</h1>
        <TodoForm />
        <TodoList />
      </div>
    </TodoProvider>
  );
}

export default App;
