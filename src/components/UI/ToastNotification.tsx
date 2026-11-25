interface Props {
  message: string;
  visible: boolean;
}

export function ToastNotification({ message, visible }: Props) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-6 right-6 z-50 transition-all duration-300 pointer-events-none
        p-3.5 rounded-xl bg-on-surface text-surface shadow-2xl flex items-center gap-2.5
        font-body text-body-sm
        ${visible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}
      `}
    >
      <span className="material-symbols-outlined text-tertiary-fixed-dim text-[20px]">check_circle</span>
      <span>{message}</span>
    </div>
  );
}
