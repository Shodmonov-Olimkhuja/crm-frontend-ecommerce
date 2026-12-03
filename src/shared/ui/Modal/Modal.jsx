import { X, AlertTriangle } from "lucide-react";

export default function Modal({ open, onClose, title, children, width = "max-w-sm", variant = "drawer" }) {
  const isConfirm = variant === "confirm";

  return (
    <div
      className={`
        fixed inset-0 z-50
        transition-all duration-300 ease-in-out
        ${open ? "visible opacity-100" : "invisible opacity-0"}
      `}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-slate-950/30 backdrop-blur-[2px]" />

      {!isConfirm && (
        <div
          className={`
            absolute right-0 top-0 h-full w-full ${width}
            bg-white shadow-2xl
            transition-transform duration-300 ease-out
            ${open ? "translate-x-0" : "translate-x-full"}
          `}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex h-[72px] items-center justify-between border-b border-slate-200 px-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                {title}
              </h2>
              <p className="mt-0.5 text-sm text-slate-500"> Заполните необходимые данные </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="
                flex h-9 w-9 items-center justify-center
                rounded-lg
                border border-slate-200
                text-slate-500
                transition-all duration-200
                hover:border-slate-300
                hover:bg-slate-50
                hover:text-slate-900
              "
            >
              <X size={18} strokeWidth={1.8} />
            </button>
          </div>

          <div className="h-[calc(100%-72px)] overflow-y-auto">
            <div className="p-6">
              {children}
            </div>
          </div>


        </div>
      )}


      {isConfirm && (
        <div
          className={`
            absolute left-1/2 top-1/2
            w-[calc(100%-32px)] max-w-md
            -translate-x-1/2 -translate-y-1/2
            rounded-xl bg-white shadow-2xl
            transition-all duration-300
            ${open ? "scale-100 opacity-100" : "scale-95 opacity-0"}
          `}
          onClick={(e) => e.stopPropagation()}
        >

          <div className="flex items-start justify-between px-6 pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50">
                <AlertTriangle
                  size={20}
                  className="text-red-500"
                />
              </div>
              <h2 className="text-lg font-semibold text-slate-900">
                {title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="
                flex h-8 w-8 items-center justify-center
                rounded-lg
                text-slate-400
                transition
                hover:bg-slate-100
                hover:text-slate-700
              "
            >
              <X size={18} />
            </button>
          </div>

          <div className="px-6 py-5">
            {children}
          </div>


        </div>
      )}
    </div>
  );
}