import { createSlice, nanoid } from '@reduxjs/toolkit';
import { useSelector } from 'react-redux';

const initialState = {
  todos: [],
};

const TodoSlice = createSlice({
  name: 'TODO',
  initialState,
  reducers: {
    addTodo(state, action) {
      const newTodo = {
        id: nanoid(),
        check: false,
        ...action.payload,
      };
      console.log(newTodo);
      state.todos.push(newTodo);
    },
    removeTodo(state, action) {
      state.todos = state.todos.filter((el) => el.id !== action.payload);
    },
    toggleChecked(state, action) {
      state.todos = state.todos.map((el) =>
        el.id === action.payload ? { ...el, check: !el.check } : el
      );
    },
  },
});

export const { addTodo, removeTodo, toggleChecked } = TodoSlice.actions;
export default TodoSlice.reducer;

export const useTodos = () => useSelector((state) => state.todos.todos);
