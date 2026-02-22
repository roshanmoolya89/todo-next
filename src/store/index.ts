import { combineReducers, configureStore } from "@reduxjs/toolkit";
import {
  TypedUseSelectorHook,
  useDispatch,
  useSelector,
  useStore,
} from "react-redux";
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  PURGE,
  REGISTER,
  REHYDRATE,
} from "redux-persist";
import { PersistPartial } from "redux-persist/lib/persistReducer";
import localStorage from "redux-persist/lib/storage";
import { NodeTodoApi } from "./api";
import todoSlice from "./todo";

const reducers = {
  [NodeTodoApi.reducerPath]: NodeTodoApi.reducer,
  todo: todoSlice,
};

const rootReducer = combineReducers(reducers);

const persistConfig = {
  key: "root",
  version: 1,
  whitelist: [],
  storage: localStorage,
};

const presistReducer = persistReducer(persistConfig, rootReducer);

export const createStore = (
  preloadedState?: ReturnType<typeof rootReducer> & PersistPartial,
) => {
  return configureStore({
    reducer: presistReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
      }).concat([NodeTodoApi.middleware]),
    preloadedState,
  });
};

const store = createStore();

// Infer the type of makeStore
export type AppStore = typeof store;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export const useAppStore = useStore.withTypes<AppStore>();
