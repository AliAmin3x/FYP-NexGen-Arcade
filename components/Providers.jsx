"use client";
import { ToastContainer } from "react-toastify";
import { SessionProvider } from "@/lib/session-context";
import { StoreProvider } from "@/lib/store-context";

export default function Providers({ initialUser, children }) {
  return (
    <SessionProvider initialUser={initialUser}>
      <StoreProvider>
        {children}
        <ToastContainer position="bottom-right" autoClose={2800} theme="dark" hideProgressBar closeOnClick />
      </StoreProvider>
    </SessionProvider>
  );
}
