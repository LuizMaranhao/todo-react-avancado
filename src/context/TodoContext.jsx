import { createContext, useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid"; // Importa o gerador de IDs únicos
import { useLocalStorage } from "../hooks/useLocalStorage";

// 1. Criamos o contexto (a "caixa" que guardará os dados)
export const TodoContext = createContext();

// 2. Criamos o Provider (o componente que "envolve" a aplicação e distribui os dados)
export const TodoProvider = ({ children }) => {
  // Estado que guarda a lista de tarefas
  const [todos, setTodos] = useLocalStorage("meus-todos", []);

  // Função para adicionar uma nova tarefa
  const addTodo = (text) => {
    const newTodo = {
      id: uuidv4(), // Gera um ID único
      text: text,
      completed: false,
    };
    setTodos([...todos, newTodo]); // Adiciona a nova tarefa mantendo as antigas
  };

  // Função para marcar como concluída ou pendente
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Função para remover uma tarefa
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // O Provider retorna os dados e funções para quem precisar usar
  return (
    <TodoContext.Provider value={{ todos, addTodo, toggleTodo, deleteTodo }}>
      {children}
    </TodoContext.Provider>
  );
};