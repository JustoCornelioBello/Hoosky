import React, { createContext, useContext, useState, useCallback } from "react";

const ModalContext = createContext(null);

export function ModalProvider({ children }) {
  const [groupDetailsId, setGroupDetailsId] = useState(null);

  const openGroupDetails = useCallback((groupId) => setGroupDetailsId(groupId), []);
  const closeGroupDetails = useCallback(() => setGroupDetailsId(null), []);

  return (
    <ModalContext.Provider value={{ groupDetailsId, openGroupDetails, closeGroupDetails }}>
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModal must be used within ModalProvider");
  return ctx;
}
