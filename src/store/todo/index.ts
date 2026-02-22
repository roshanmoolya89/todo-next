import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type TodoState = {
  id: string | number;
  title: string;
  completed: boolean;
};

const initialState: TodoState[] = [];

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodos: (state: TodoState[], action: PayloadAction<TodoState[]>) => {
      return action.payload;
    },
    addTodo: (state: TodoState[], action: PayloadAction<TodoState>) => {
      state.push(action.payload);
    },
    removeTodo: (state: TodoState[], action: PayloadAction<TodoState>) => {
      return state.filter((todo) => todo.id !== action.payload.id);
    },
  },
  selectors: {
    getTodos: (state: TodoState[]): TodoState[] => state,
    getTodoById: (state: TodoState[], id: string | number): TodoState => {
      return state.filter((todo) => todo.id === id)[0] || false;
    },
  },
});

export const { addTodo, addTodos, removeTodo } = todoSlice.actions;
export const { getTodos, getTodoById } = todoSlice.selectors;
export default todoSlice.reducer;
