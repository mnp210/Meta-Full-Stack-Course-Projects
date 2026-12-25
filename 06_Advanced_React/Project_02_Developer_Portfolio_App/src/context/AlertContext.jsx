import { createContext, useContext, useState } from 'react';

const AlertContext = createContext(undefined);

export function AlertProvider({ children }) {
  const [state, setState] = useState({
    isOpen: false,
    type: 'success',
    message: '',
  });

  const onOpen = (type, message) => setState({ isOpen: true, type, message });
  const onClose = () => setState({ isOpen: false, type: 'success', message: '' });

  return (
    <AlertContext.Provider value={{ ...state, onOpen, onClose }}>
      {children}
    </AlertContext.Provider>
  );
}

export function useAlertContext() {
  const ctx = useContext(AlertContext);
  if (!ctx) {
    throw new Error('useAlertContext must be used inside AlertProvider');
  }
  return ctx;
}
