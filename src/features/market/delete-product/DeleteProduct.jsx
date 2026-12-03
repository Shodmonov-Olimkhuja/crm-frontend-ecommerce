import { useDispatch } from "react-redux";
import { removeProduct } from "../../../entities/market/model/marketSlise";

export default function DeleteProduct({ onClose, product }) {
    const dispatch = useDispatch();

    console.log(product);


    const handleDeleteProduct = async () => {
        try {
            await dispatch(removeProduct(product.id)).unwrap();

            onClose();
        } catch (error) {
            console.error("Ошибка при удалении товара:", error);
        }
    };

    return (
        <div>
            <p className="text-sm leading-6 text-slate-600"> Вы точно хотите удалить этот товар? </p>
            <div className="mt-6 flex justify-end gap-3">
                <button
                    type="button"
                    onClick={onClose}
                    className="rounded-lg border border-slate-200 px-4 py-2 text-sm"
                > Нет </button>
                <button
                    type="button"
                    onClick={handleDeleteProduct}
                    className="rounded-lg bg-red-500 px-4 py-2 text-sm text-white"
                > Да, удалить </button>
            </div>
        </div>
    );
}
