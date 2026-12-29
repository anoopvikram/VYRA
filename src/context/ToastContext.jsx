import { useEffect, useRef, useState } from "react";
import { FiCheckCircle, FiInfo, FiX, FiAlertCircle } from "react-icons/fi";
import { ToastContext } from "./toastContext";

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const timer = useRef(null);

  const dismiss = () => {
    clearTimeout(timer.current);
    setToast(null);
  };

  const showToast = ({ message, type = "success", duration = 3000 }) => {
    clearTimeout(timer.current);
    setToast({ message, type });
    timer.current = setTimeout(() => setToast(null), duration);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && (
        <div role="status" className="fixed inset-x-3 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[100] mx-auto flex max-w-sm items-center gap-3 rounded-2xl border border-white/15 bg-gray-800 p-3 text-white shadow-xl animate-slide-in sm:inset-x-auto sm:right-6 sm:mx-0">
          {toast.type === "error" ? <FiAlertCircle className="shrink-0 text-red-300" /> : toast.type === "info" ? <FiInfo className="shrink-0 text-gray-300" /> : <FiCheckCircle className="shrink-0 text-green-300" />}
          <p className="min-w-0 flex-1 break-words text-sm">{toast.message}</p>
          <button type="button" aria-label="Dismiss notification" onClick={dismiss} className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-white/10"><FiX /></button>
        </div>
      )}
    </ToastContext.Provider>
  );
}
