import React, { createContext, useContext, useState } from 'react';
import { FilterState } from '../utils/interface';

const modelsContext = createContext<{
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
} | null>(null);

export const ModelsContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [filters, setFilters] = useState<FilterState>({
    domain: new Set<string>(),
    modelType: new Set<string>(),
    kit: new Set(),
    device: new Set(),
    application: new Set(),
  });

  return (
    <modelsContext.Provider value={{ filters, setFilters }}>{children}</modelsContext.Provider>
  );
};

export const useModelsContext = () => {
  const context = useContext(modelsContext);
  if (!context) {
    throw new Error('useModelsContext must be used inside modelsContextProvider');
  }
  return context;
};