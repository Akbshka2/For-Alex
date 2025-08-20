import { configureStore } from "@reduxjs/toolkit";
import todosReducer from './slice/TodoSlice'
import listsReducer from './slice/ListSlice'

const store = configureStore({
    reducer: {
        todos: todosReducer,
        lists: listsReducer
    }
})

export default store