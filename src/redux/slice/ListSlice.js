import { createSlice, nanoid } from '@reduxjs/toolkit';
import { useSelector } from 'react-redux';

const initialState = {
  lists: [],
};

const ListSlice = createSlice({
  name: 'LIST',
  initialState,
  reducers: {
    addList(state, action) {
      const newList = {
        id: nanoid(),
        title: action.payload,
      };
      console.log(newList);
      state.lists.push(newList);
    },
    removeList(state, action) {
      state.lists = state.lists.filter((el) => el.id !== action.payload);
    },
  },
});

export const { addList, removeList } = ListSlice.actions;
export default ListSlice.reducer;

export const useLists = () => useSelector((state) => state.lists.lists);
