import { Coins, Edit3, MoreVertical, Trash2 } from "lucide-react";
import { useState } from "react";

export default function CardProduct({ product, onEdit, onDelete }) {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <article className="overflow-visible rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
            <div className="relative h-52 overflow-visible rounded-t-2xl bg-slate-50">
                <img
                    className="h-full w-full rounded-t-2xl object-contain"
                    src={product.image}
                    alt={product.title}
                />
                <span
                    className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-medium ${product.status === "active"
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-slate-100 text-slate-500"
                        }`}
                >
                    {product.status === "active"
                        ? "Активен"
                        : "Скрыт"}
                </span>
                <button
                    type="button"
                    onClick={() =>
                        setIsMenuOpen((prev) => !prev)
                    }
                    className="absolute right-3 top-3 z-30 flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white/95 text-slate-500 shadow-sm transition hover:bg-white hover:text-slate-900"
                >
                    <MoreVertical size={19} />
                </button>
                {isMenuOpen && (
                    <div className="absolute right-3 top-14 z-50 w-44 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
                        <button
                            type="button"
                            onClick={() => {
                                onEdit(product);
                                setIsMenuOpen(false);
                            }}
                            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
                        >
                            <Edit3 size={16} />
                            <span>Редактировать</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                onDelete(product);
                                setIsMenuOpen(false);
                            }}
                            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm text-red-500 transition hover:bg-red-50"
                        >
                            <Trash2 size={16} />
                            <span>Удалить</span>
                        </button>
                    </div>
                )}
            </div>
            <div className="p-4">
                <span className="text-xs font-medium text-blue-500">
                    {product.categoryName}
                </span>
                <h3 className="mt-1 line-clamp-1 text-base font-semibold text-slate-900">
                    {product.title}
                </h3>
                <p className="mt-1 line-clamp-2 min-h-[40px] text-sm leading-5 text-slate-500">
                    {product.description}
                </p>
                <div className="mt-4 flex items-center gap-2">
                    <Coins
                        size={18}
                        className="text-yellow-500"
                    />
                    <strong className="text-lg font-semibold text-slate-900">
                        {product.price.toLocaleString("ru-RU")}
                    </strong>
                    <span className="text-sm text-slate-400">
                        баллов
                    </span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-slate-50 p-3">
                        <span className="block text-xs text-slate-400">
                            Остаток
                        </span>
                        <strong
                            className={`mt-1 block text-sm ${product.stock === 0
                                    ? "text-red-500"
                                    : "text-slate-700"
                                }`}
                        >
                            {product.stock === null
                                ? "∞"
                                : product.stock}
                        </strong>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-3">
                        <span className="block text-xs text-slate-400">
                            Выдано
                        </span>
                        <strong className="mt-1 block text-sm text-slate-700">
                            {product.sold}
                        </strong>
                    </div>
                </div>
                <button
                    type="button"
                    onClick={() => onEdit(product)}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                >
                    <Edit3 size={16} />
                    Редактировать
                </button>
            </div>
        </article>
    );
}
