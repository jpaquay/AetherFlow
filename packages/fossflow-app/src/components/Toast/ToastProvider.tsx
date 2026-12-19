import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  ReactNode
} from 'react';
import './Toast.css';

export type ToastVariant = 'info' | 'success' | 'warning' | 'error';

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface Toast {
  id: number;
  message: string;
  variant: ToastVariant;
  action?: ToastAction;
}

interface ShowToastOptions {
  variant?: ToastVariant;
  /** Milliseconds before auto-dismiss. Pass 0 to require manual dismissal. */
  duration?: number;
  action?: ToastAction;
}

interface ConfirmOptions {
  title: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Renders the confirm button in a destructive style. */
  destructive?: boolean;
}

interface ToastContextValue {
  showToast: (message: string, options?: ShowToastOptions) => number;
  dismissToast: (id: number) => void;
  /** Promise-based replacement for window.confirm(). */
  confirm: (options: ConfirmOptions) => Promise<boolean>;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const DEFAULT_DURATION: Record<ToastVariant, number> = {
  info: 4000,
  success: 3000,
  warning: 6000,
  error: 0 // errors stay until dismissed
};

const VARIANT_ICON: Record<ToastVariant, string> = {
  info: 'ℹ️',
  success: '✅',
  warning: '⚠️',
  error: '⛔'
};

interface PendingConfirm extends ConfirmOptions {
  resolve: (value: boolean) => void;
}

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [pendingConfirm, setPendingConfirm] = useState<PendingConfirm | null>(null);
  const nextId = useRef(1);
  const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>());

  const dismissToast = useCallback((id: number) => {
    const timer = timers.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timers.current.delete(id);
    }
    setToasts((prev) => {
      return prev.filter((t) => {
        return t.id !== id;
      });
    });
  }, []);

  const showToast = useCallback(
    (message: string, options: ShowToastOptions = {}) => {
      const variant = options.variant ?? 'info';
      const id = nextId.current++;
      const toast: Toast = { id, message, variant, action: options.action };

      setToasts((prev) => {
        // Keep the stack short; oldest falls off first.
        return [...prev.slice(-3), toast];
      });

      const duration = options.duration ?? DEFAULT_DURATION[variant];
      if (duration > 0) {
        timers.current.set(
          id,
          setTimeout(() => {
            return dismissToast(id);
          }, duration)
        );
      }
      return id;
    },
    [dismissToast]
  );

  const confirm = useCallback((options: ConfirmOptions) => {
    return new Promise<boolean>((resolve) => {
      setPendingConfirm({ ...options, resolve });
    });
  }, []);

  const resolveConfirm = useCallback(
    (value: boolean) => {
      setPendingConfirm((current) => {
        current?.resolve(value);
        return null;
      });
    },
    []
  );

  const value = useMemo(() => {
    return { showToast, dismissToast, confirm };
  }, [showToast, dismissToast, confirm]);

  return (
    <ToastContext.Provider value={value}>
      {children}

      <div className="toast-region" role="status" aria-live="polite">
        {toasts.map((toast) => {
          return (
            <div key={toast.id} className={`toast toast--${toast.variant}`}>
              <span className="toast__icon" aria-hidden="true">
                {VARIANT_ICON[toast.variant]}
              </span>
              <span className="toast__message">{toast.message}</span>
              {toast.action && (
                <button
                  type="button"
                  className="toast__action"
                  onClick={() => {
                    toast.action?.onClick();
                    dismissToast(toast.id);
                  }}
                >
                  {toast.action.label}
                </button>
              )}
              <button
                type="button"
                className="toast__close"
                aria-label="Dismiss notification"
                onClick={() => {
                  return dismissToast(toast.id);
                }}
              >
                ×
              </button>
            </div>
          );
        })}
      </div>

      {pendingConfirm && (
        <ConfirmDialog
          options={pendingConfirm}
          onResolve={resolveConfirm}
        />
      )}
    </ToastContext.Provider>
  );
};

const ConfirmDialog = ({
  options,
  onResolve
}: {
  options: ConfirmOptions;
  onResolve: (value: boolean) => void;
}) => {
  const confirmRef = useRef<HTMLButtonElement>(null);

  return (
    <div
      className="confirm-overlay"
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          e.stopPropagation();
          onResolve(false);
        }
      }}
    >
      <div
        className="confirm-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        aria-describedby={options.message ? 'confirm-message' : undefined}
        ref={(el) => {
          // Focus the safe action first so Enter never destroys anything.
          if (el && confirmRef.current) confirmRef.current.focus();
        }}
      >
        <h2 id="confirm-title">{options.title}</h2>
        {options.message && <p id="confirm-message">{options.message}</p>}
        <div className="confirm-dialog__buttons">
          <button
            type="button"
            ref={confirmRef}
            onClick={() => {
              return onResolve(false);
            }}
          >
            {options.cancelLabel ?? 'Cancel'}
          </button>
          <button
            type="button"
            className={
              options.destructive ? 'confirm-dialog__destructive' : undefined
            }
            onClick={() => {
              return onResolve(true);
            }}
          >
            {options.confirmLabel ?? 'OK'}
          </button>
        </div>
      </div>
    </div>
  );
};

export const useToast = (): ToastContextValue => {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return ctx;
};
