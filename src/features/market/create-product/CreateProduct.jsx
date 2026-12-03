import { Coins, Image, Package, Tag, X } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addProduct } from "../../../entities/market/model/marketSlice";

export default function CreateProduct({ onClose }) {

    const dispatch = useDispatch();

    const [image, setImage] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("tech");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");
    const [status, setStatus] = useState("active");

    const createNewProduct = async (e) => {
        e.preventDefault();

        const newProduct = {
            image,
            title,
            description,
            category,
            categoryName:
                category === "tech"
                    ? "Техника"
                    : category === "clothes"
                        ? "Одежда"
                        : category === "accessories"
                            ? "Аксессуары"
                            : category === "education"
                                ? "Обучение"
                                : "Другое",
            price: Number(price),
            stock: Number(stock),
            sold: 0,
            status,
        };

        try {
            await dispatch(addProduct(newProduct)).unwrap();
            onClose();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <form
            onSubmit={createNewProduct}
            className="flex flex-col gap-5"
        >

            <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                    <Image size={16} className="text-slate-400" />
                    Изображение товара
                </label>

                <input
                    type="url"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="https://example.com/image.jpg"
                    required
                    className="
                        w-full rounded-lg
                        border border-slate-200
                        bg-white px-3 py-2.5
                        text-sm text-slate-900
                        outline-none
                        transition
                        placeholder:text-slate-400
                        focus:border-blue-500
                        focus:ring-2 focus:ring-blue-500/10
                    "
                />

                <p className="mt-1.5 text-xs text-slate-400">
                    Вставьте URL изображения товара
                </p>
            </div>

            {image && (
                <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                    <img
                        src={image}
                        alt="Предпросмотр"
                        className="h-40 w-full object-contain"
                    />

                    <button
                        type="button"
                        onClick={() => setImage("")}
                        className="
                            absolute right-3 top-3
                            flex h-8 w-8 items-center justify-center
                            rounded-lg
                            bg-white/90
                            text-slate-500
                            shadow-sm
                            transition
                            hover:bg-white
                            hover:text-red-500
                        "
                    >
                        <X size={16} />
                    </button>
                </div>
            )}

            <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                    <Tag size={16} className="text-slate-400" />
                    Название товара
                </label>

                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Например: Беспроводные наушники"
                    required
                    className="
                        w-full rounded-lg
                        border border-slate-200
                        bg-white px-3 py-2.5
                        text-sm text-slate-900
                        outline-none
                        transition
                        placeholder:text-slate-400
                        focus:border-blue-500
                        focus:ring-2 focus:ring-blue-500/10
                    "
                />
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                    Описание
                </label>

                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                    placeholder="Bluetooth наушники для музыки и обучения"
                    required
                    className="
                        w-full resize-none rounded-lg
                        border border-slate-200
                        bg-white px-3 py-2.5
                        text-sm text-slate-900
                        outline-none
                        transition
                        placeholder:text-slate-400
                        focus:border-blue-500
                        focus:ring-2 focus:ring-blue-500/10
                    "
                />
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                    Категория
                </label>

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                    className="
                        w-full rounded-lg
                        border border-slate-200
                        bg-white px-3 py-2.5
                        text-sm text-slate-700
                        outline-none
                        transition
                        focus:border-blue-500
                        focus:ring-2 focus:ring-blue-500/10
                    "
                >
                    <option value="tech">
                        Техника
                    </option>

                    <option value="clothes">
                        Одежда
                    </option>

                    <option value="accessories">
                        Аксессуары
                    </option>

                    <option value="education">
                        Обучение
                    </option>

                    <option value="other">
                        Другое
                    </option>
                </select>
            </div>

            <div className="grid grid-cols-2 gap-4">

                {/* PRICE */}
                <div>
                    <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                        <Coins size={16} className="text-slate-400" />
                        Цена
                    </label>

                    <div className="relative">
                        <input
                            type="number"
                            min="0"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            placeholder="2500"
                            required
                            className="
                                w-full rounded-lg
                                border border-slate-200
                                bg-white
                                px-3 py-2.5 pr-10
                                text-sm text-slate-900
                                outline-none
                                transition
                                placeholder:text-slate-400
                                focus:border-blue-500
                                focus:ring-2 focus:ring-blue-500/10
                            "
                        />

                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm">
                            <Coins size={16} color="gold" />
                        </span>
                    </div>
                </div>


                {/* STOCK */}
                <div>
                    <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                        <Package size={16} className="text-slate-400" />
                        Количество
                    </label>

                    <input
                        type="number"
                        min="0"
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                        placeholder="5"
                        required
                        className="
                            w-full rounded-lg
                            border border-slate-200
                            bg-white px-3 py-2.5
                            text-sm text-slate-900
                            outline-none
                            transition
                            placeholder:text-slate-400
                            focus:border-blue-500
                            focus:ring-2 focus:ring-blue-500/10
                        "
                    />
                </div>
            </div>

            <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                    Статус товара
                </label>

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="
                        w-full rounded-lg
                        border border-slate-200
                        bg-white px-3 py-2.5
                        text-sm text-slate-700
                        outline-none
                        transition
                        focus:border-blue-500
                        focus:ring-2 focus:ring-blue-500/10
                    "
                >
                    <option value="active">
                        Активен
                    </option>

                    <option value="inactive">
                        Неактивен
                    </option>
                </select>
            </div>

            <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-4">
                <div className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                        ℹ
                    </div>

                    <div>
                        <p className="text-sm font-medium text-slate-800">
                            Информация
                        </p>

                        <p className="mt-1 text-xs leading-5 text-slate-500">
                            Количество проданных товаров автоматически
                            начнётся с 0 и будет увеличиваться при выдаче
                            товара студентам.
                        </p>
                    </div>
                </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">

                <button
                    type="button"
                    onClick={onClose}
                    className="
                        rounded-lg
                        border border-slate-200
                        px-4 py-2.5
                        text-sm font-medium
                        text-slate-600
                        transition
                        hover:bg-slate-50
                        hover:text-slate-900
                    "
                >
                    Отмена
                </button>

                <button
                    type="submit"
                    className="
                        rounded-lg
                        bg-blue-600
                        px-5 py-2.5
                        text-sm font-medium
                        text-white
                        shadow-sm
                        transition
                        hover:bg-blue-700
                        active:scale-[0.98]
                    "
                >
                    Добавить товар
                </button>

            </div>

        </form>
    );
}
