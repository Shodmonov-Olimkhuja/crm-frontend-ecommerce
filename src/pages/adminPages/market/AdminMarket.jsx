import { useEffect, useState } from "react";

// Icons / css
import "./AdminMarket.css";
import { Plus, Package, ShoppingBag, Coins, TrendingUp } from "lucide-react";

// conponents
import Title from "../../../shared/ui/Title/Title";
import Button from "../../../shared/ui/Button/Button";
import LoaderSpinner from "../../../shared/ui/LoaderSpinner/LoaderSpinner";
import KPICard from "../../../shared/ui/Card/KPICard";
import Modal from "../../../shared/ui/Modal/Modal";
import CardProduct from "../../../entities/market/ui/CardProduct/CardProduct";
import AppSnackbar from "../../../shared/ui/Snackbar/AppSnackbar";

// redux / store
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../../../entities/market/model/marketSlice";

// features
import UpdateProduct from "../../../features/market/update-product/UpdateProduct";
import DeleteProduct from "../../../features/market/delete-product/DeleteProduct";
import CreateProduct from "../../../features/market/create-product/CreateProduct";



export default function AdminMarket() {

    const dispatch = useDispatch()
    const { error, loading, products } = useSelector(state => state.products)

    const [activeModal, setActiveModal] = useState(null)
    const [selectedProduct, setSelectedProduct] = useState(null)

    const handleEditProduct = (product) => {
        setActiveModal('edit')
        setSelectedProduct(product)
    }

    const handleDeleteProduct = (product) => {
        setSelectedProduct(product)
        setActiveModal('delete')
    }

    const handleCreateProduct = () => {
        setSelectedProduct(null)
        setActiveModal('create')
    }

    const handleCloseModal = () => {
        setActiveModal(null)
        setSelectedProduct(null)
    }

    useEffect(() => {
        dispatch(fetchProducts())
    }, [dispatch])


    if (loading) return <div className="flex justify-center items-center min-h-[70vh]"> <LoaderSpinner /> </div>
    if (error) return <AppSnackbar title={error} icon={"warning"} />

    const totalProducts = products.length
    const activeProducts = products.filter(product => product.status === 'active').length
    const KPICardObject = [
        {
            title: "Всего товаров",
            value: totalProducts,
            icon: <Package size={21} />,
            bgColor: "bg-white"
        },
        {
            title: "Активные",
            value: activeProducts,
            icon: <TrendingUp size={21} />,
            bgColor: "bg-white"
        },
        {
            title: "Выдано наград ( Скоро появится! )",
            value: 0,
            icon: <ShoppingBag size={21} />,
            bgColor: "bg-white"
        },
        {
            title: "Баллов потрачено ( Скоро появится! )",
            value: 0,
            icon: <Coins color="gold" size={21} />,
            bgColor: "bg-white"
        }

    ]

    return (
        <div className=" flex flex-col gap-5 reward-store">

            <Modal
                open={activeModal === "create" || activeModal === "edit"}
                onClose={handleCloseModal}
                title={
                    activeModal === "edit"
                        ? "Редактировать товар"
                        : "Добавить товар"
                }
            >
                {activeModal === "create" && (
                    <CreateProduct onClose={handleCloseModal} />
                )}

                {activeModal === "edit" && selectedProduct && (
                    <UpdateProduct
                        product={selectedProduct}
                        onClose={handleCloseModal}
                    />
                )}
            </Modal>



            <Modal
                open={activeModal === "delete"}
                onClose={handleCloseModal}
                title="Удалить товар?"
                variant="confirm"
            >
                {selectedProduct && (
                    <DeleteProduct
                        product={selectedProduct}
                        onClose={handleCloseModal}
                    />
                )}
            </Modal>

            <div className=" flex flex-col justify-between gap-4 md:flex-row md:items-center" >
                <Title title="Магазин наград" description="Управление товарами и наградами за учебные достижения" />
                <Button onClick={handleCreateProduct} icon={< Plus size={13} />} title={"Добавить товар"} />
            </div>

            <section className="store-stats">
                {
                    KPICardObject.map((e, i) => (
                        <KPICard
                            key={i}
                            obj={e}
                        />
                    ))
                }
            </section>


            <div className="products-header">
                <div>
                    <h2>Товары</h2>
                    <span> {products.length} товаров </span>
                </div>
                <span className="sort-label"> По популярности </span>
            </div>
            <div className="products-grid">
                {products.toReversed().map((product) => (
                    <CardProduct
                        key={product.id}
                        product={product}
                        onEdit={handleEditProduct}
                        onDelete={handleDeleteProduct} />
                ))}
            </div>
        </div>
    );
}
