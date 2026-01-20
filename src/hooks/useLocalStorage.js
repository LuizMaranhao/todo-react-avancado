import { useState, useEffect } from "react";

// Este hook aceita uma 'key' (nome no storage) e um 'initialValue'
export function useLocalStorage(key, initialValue) {
  // Estado para armazenar o valor
  const [storedValue, setStoredValue] = useState(() => {
    try {
      // Tenta buscar do localStorage
      const item = window.localStorage.getItem(key);
      // Se existir, retorna o item; senão, retorna o valor inicial
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error("Erro ao carregar localStorage:", error);
      return initialValue;
    }
  });

  // useEffect para atualizar o localStorage sempre que o valor mudar
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error("Erro ao salvar no localStorage:", error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}