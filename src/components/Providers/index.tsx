"use client";

import { createStore } from "@/src/store";
import { ReactNode, useMemo } from "react";
import { Provider } from "react-redux";
import { persistStore } from "redux-persist";
import { PersistGate } from "redux-persist/integration/react";

interface ProvidersProps {
  children: ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  const { store, persistor } = useMemo(() => {
    const store = createStore();
    const persistor = persistStore(store);
    return { store, persistor };
  }, []);

  return (
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={null}>
        {children}
      </PersistGate>
    </Provider>
  );
}
