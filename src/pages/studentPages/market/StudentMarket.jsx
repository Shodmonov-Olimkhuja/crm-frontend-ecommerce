import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchProducts } from "../../../entities/market/model/marketSlise"
import { Coins } from "lucide-react"



export default function StudentMarket() {

    const dispatch = useDispatch()
    const { error, loading, products } = useSelector(state => state.products)

    useEffect(() => {
        dispatch(fetchProducts())
    }, [dispatch])


    if (loading) {
        return <div>Loading ...</div>
    }

    if (error) {
        return <h1> Laoding ... </h1>
    }


    return (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {
                products.map((product) => {
                    return (
                        <div className="group w-full max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                            {/* Image */}
                            <div className="relative flex items-center justify-center overflow-hidden bg-slate-50">
                                {/* Badge */}
                                <span className="absolute left-4 top-4 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
                                    Популярное
                                </span>

                                <img
                                    src={product.image}
                                    alt="Беспроводные наушники"
                                    className="h-52 w-52 object-contain transition-transform duration-500 "
                                />
                            </div>

                            {/* Content */}
                            <div className="p-5">

                                {/* Category */}
                                <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400">
                                    {product.categoryName}
                                </p>

                                {/* Title */}
                                <h3 className="line-clamp-2 text-lg font-semibold text-slate-900">
                                    {product.title}
                                </h3>

                                {/* Description */}
                                <p className="mt-2 line-clamp-2 text-sm text-slate-500">
                                    {product.description}
                                </p>

                                {/* Price */}
                                <div className=" bg-gray-100 px-4 py-2 rounded-lg mt-5 flex items-center justify-between">
                                    <div>
                                        <p className="text-xs text-slate-400">
                                            Стоимость
                                        </p>

                                        <div className="mt-1 flex items-center gap-1.5">
                                            <span className="text-2xl font-bold text-slate-900">
                                                {product.price}
                                            </span>
                                            <span className="text-lg">
                                                <Coins color="gold" />
                                            </span>
                                            <span className="text-gray-400">
                                                /баллов
                                            </span>
                                        </div>
                                    </div>

                                    {/* Stock */}
                                    <span className="text-xs font-medium text-emerald-600">
                                        В наличии {product.stock}шт
                                    </span>
                                </div>

                                {/* Button */}
                                <button
                                    className="mt-5 flex justify-center gap-2 w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98]"
                                >
                                    Обменять за {product.price} <Coins color="gold"/>
                                </button>
                            </div>
                        </div>
                    )
                })
            }
        </div>
    )
}