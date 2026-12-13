import { createContext, useContext } from 'react';

// The state lives in App.jsx (useState). Context only hands it down to any component that needs it.
export const StoreContext = createContext(null);
export const useStore = () => useContext(StoreContext);
