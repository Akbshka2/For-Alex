import { useState } from 'react';

const useLocalStorage = (name) => {
  const [storage, setStorage] = useState(null);

  const setLocalStorage = (data) => {
    localStorage.setItem(name, JSON.stringify(data))
  };

  const getLocalStorage = () => {
    return JSON.parse(localStorage.getItem(name))
  };

  const removeLocalStorage = () => {
    localStorage.removeItem(name)
  };

  
};
