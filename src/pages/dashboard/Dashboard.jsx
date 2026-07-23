import StatCard from '../../component/statCard.jsx';
import { orders, revenueByDay, inventory, staff } from '../../data/mockData.js';

export default function Dashboard() {
    // Динамические расчеты вместо захардкоженных значений
    const activeOrdersCount = orders.filter((o) => o.status !== 'served').length;
    const newOrdersCount = orders.filter((o) => o.status === 'new').length;
    const todayRevenue = revenueByDay && revenueByDay.length > 0 
        ? revenueByDay[revenueByDay.length - 1].revenue 
        : 12345;
    const lowStockCount = inventory.filter((i) => i.stock < i.min).length;
    const onShiftCount = staff.filter((s) => s.status === 'на смене').length;
    const totalStaffCount = staff.length;

    return (
        <div className="shadow-lg bg-white p-6 rounded-2xl flex flex-col gap-6">
            {/* Карточки статистики */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Выручка */}
                <div className="border border-emerald-100 flex flex-col bg-emerald-50/50 gap-2 p-4 rounded-2xl shadow-sm">
                    <p className="text-sm text-gray-600 font-medium">Выручка сегодня</p>
                    <h1 className="text-2xl font-bold text-emerald-900">{todayRevenue} сомон</h1>
                    <div className="flex text-xs items-center gap-1.5">
                        <span className="px-2 py-0.5 bg-emerald-600 text-white rounded-md font-semibold">+12%</span>
                        <span className="text-gray-500">к прошлому вторнику</span>
                    </div>
                </div>

                {/* Активные заказы */}
                <div className="border border-amber-100 flex flex-col bg-amber-50/50 gap-2 p-4 rounded-2xl shadow-sm">
                    <p className="text-sm text-gray-600 font-medium">Активные заказы</p>
                    <h1 className="text-2xl font-bold text-amber-900">{activeOrdersCount} заказов</h1>
                    <div className="flex text-xs items-center gap-1.5">
                        <span className="px-2 py-0.5 bg-amber-500 text-white rounded-md font-semibold">{newOrdersCount} новых</span>
                        <span className="text-gray-500">на рейке сейчас</span>
                    </div>
                </div>

                {/* Склад */}
                <div className="border border-rose-100 flex flex-col bg-rose-50/50 gap-2 p-4 rounded-2xl shadow-sm">
                    <p className="text-sm text-gray-600 font-medium">Позиции ниже минимума</p>
                    <h1 className="text-2xl font-bold text-rose-900">{lowStockCount} позиции</h1>
                    <div className="flex text-xs items-center gap-1.5">
                        <span className="px-2 py-0.5 bg-rose-500 text-white rounded-md font-semibold">требует закупки</span>
                        <span className="text-gray-500">на складе</span>
                    </div>
                </div>

                {/* Персонал */}
                <div className="border border-gray-200 flex flex-col bg-gray-50/50 gap-2 p-4 rounded-2xl shadow-sm">
                    <p className="text-sm text-gray-600 font-medium">На смене</p>
                    <h1 className="text-2xl font-bold text-gray-800">{onShiftCount} / {totalStaffCount}</h1>
                    <div className="flex text-xs items-center gap-1.5">
                        <span className="text-gray-500">сотрудников сегодня</span>
                    </div>
                </div>
            </div>

            {/* Дополнительный блок графиков/статистики */}
            <StatCard />
        </div>
    );
}