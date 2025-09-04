'use client';

import { Provider } from 'react-redux';
import { store } from './store/index';
import { Toaster } from "react-hot-toast";

export function Providers({ children }) {
  return <Provider store={store}>{children}  <Toaster
  position="top-right"
  toastOptions={{
    success: {
      style: {
        background: "#d1fae5",
        color: "#065f46",
      },
    },
    error: {
      style: {
        background: "#fee2e2",
        color: "#991b1b",
      },
    },
  }}
/></Provider>;
}
