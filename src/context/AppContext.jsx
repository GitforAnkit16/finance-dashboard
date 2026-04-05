'use client';

import { createContext, useContext, useReducer, useEffect, useState } from 'react';
import { TRANSACTIONS } from '@/data/mockData';

const STORAGE_KEY = 'finance-dashboard';

// initial state
const initialState = {
  role: 'admin',
  transactions: TRANSACTIONS,
  filters: {
    search: '',
    category: 'all',
    type: 'all',
    status: 'all',
    sortBy: 'date',
    sortDir: 'desc',
    from: '',
    to: '',
  },
};

// reducer
function reducer(state, action) {
  switch (action.type) {
    case 'SET_ROLE':
      return { ...state, role: action.payload };

    case 'ADD_TRANSACTION': {
      const newTxn = {
        ...action.payload,
        id: Date.now(),
        status: 'completed',
      };

      return {
        ...state,
        transactions: [newTxn, ...state.transactions],
      };
    }

    case 'EDIT_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map((txn) =>
          txn.id === action.payload.id
            ? { ...txn, ...action.payload }
            : txn
        ),
      };

    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(
          (txn) => txn.id !== action.payload
        ),
      };

    case 'SET_FILTERS':
      return {
        ...state,
        filters: {
          ...state.filters,
          ...action.payload,
        },
      };

    case 'RESET_FILTERS':
      return {
        ...state,
        filters: initialState.filters,
      };

    default:
      return state;
  }
}

const AppContext = createContext();

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(
    reducer,
    initialState,
    (init) => {
      if (typeof window !== 'undefined' && window.localStorage) {
        try {
          const saved = localStorage.getItem(STORAGE_KEY);
          return saved ? JSON.parse(saved) : init;
        } catch {
          return init; // fallback if corrupted
        }
      }
      return init;
    }
  );

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // persist to localStorage
  useEffect(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state]);

  if (!isMounted) return null;

  const actions = {
    setRole: (role) => dispatch({ type: 'SET_ROLE', payload: role }),
    addTransaction: (txn) =>
      dispatch({ type: 'ADD_TRANSACTION', payload: txn }),
    editTransaction: (txn) =>
      dispatch({ type: 'EDIT_TRANSACTION', payload: txn }),
    deleteTransaction: (id) =>
      dispatch({ type: 'DELETE_TRANSACTION', payload: id }),
    setFilters: (filters) =>
      dispatch({ type: 'SET_FILTERS', payload: filters }),
    resetFilters: () => dispatch({ type: 'RESET_FILTERS' }),
  };

  return (
    <AppContext.Provider value={{ state, actions }}>
      {children}
    </AppContext.Provider>
  );
}

// hook
export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('useApp must be used inside AppProvider');
  }

  return context;
}