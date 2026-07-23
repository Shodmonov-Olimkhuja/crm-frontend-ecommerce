import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
} from "recharts";


// 1. Выручка за неделю
const revenueData = [
    { day: "Пн", revenue: 4500 },
    { day: "Вт", revenue: 6200 },
    { day: "Ср", revenue: 5200 },
    { day: "Чт", revenue: 7800 },
    { day: "Пт", revenue: 9000 },
    { day: "Сб", revenue: 12000 },
    { day: "Вс", revenue: 10000 },
];


// 3. Активные заказы
const ordersData = [
    {
        name:"Новые",
        count:12
    },
    {
        name:"Готовятся",
        count:8
    },
    {
        name:"Готовы",
        count:5
    },
];


// 4. Склад
const stockData = [
    {
        name:"Мясо",
        value:20
    },
    {
        name:"Рис",
        value:15
    },
    {
        name:"Овощи",
        value:8
    },
    {
        name:"Масло",
        value:5
    },
];


// 5. Персонал
const staffData = [
    {
        name:"На смене",
        value:12
    },
    {
        name:"Выходной",
        value:5
    },
];


const COLORS=[
    "#c69749",
    "#014d42",
];



export default function RestaurantAnalytics(){


return (

<div className="grid grid-cols-1 lg:grid-cols-2 gap-5">


{/* 1 Выручка за неделю */}

<div className="bg-[#014d427b] p-5 rounded-2xl text-white">

<h3 className="mb-4 text-xl font-bold">
Выручка за неделю
</h3>


<ResponsiveContainer width="100%" height={250}>

<AreaChart data={revenueData}>


<CartesianGrid 
stroke="rgba(255,255,255,.1)"
/>


<XAxis 
dataKey="day"
stroke="#fff"
/>


<YAxis
stroke="#fff"
/>


<Tooltip/>


<Area

type="monotone"

dataKey="revenue"

stroke="#c69749"

fill="#c69749"

fillOpacity={0.3}

/>


</AreaChart>

</ResponsiveContainer>

</div>





{/* 2 Выручка сегодня */}

<div className="bg-[#014d42] p-5 rounded-2xl text-white">

<h3 className="mb-4 text-xl font-bold">
Выручка сегодня
</h3>


<div className="text-4xl font-bold">
12 500 ₽
</div>


<p className="text-green-300 mt-2">
↑ 15% к вчерашнему дню
</p>


</div>






{/* 3 Активные заказы */}

<div className="bg-[#014d42] p-5 rounded-2xl text-white">


<h3 className="mb-4 text-xl font-bold">
Активные заказы
</h3>


<ResponsiveContainer width="100%" height={250}>


<BarChart data={ordersData}>


<XAxis 
dataKey="name"
stroke="#fff"
/>


<YAxis
stroke="#fff"
/>


<Tooltip/>


<Bar

dataKey="count"

fill="#c69749"

/>


</BarChart>


</ResponsiveContainer>


</div>







{/* 4 Позиции ниже минимума */}

<div className="bg-[#014d42] p-5 rounded-2xl text-white">


<h3 className="mb-4 text-xl font-bold">
Позиции ниже минимума
</h3>


<ResponsiveContainer width="100%" height={250}>


<BarChart data={stockData}>


<XAxis 
dataKey="name"
stroke="#fff"
/>


<YAxis
stroke="#fff"
/>


<Tooltip/>


<Bar

dataKey="value"

fill="#ef4444"

/>


</BarChart>


</ResponsiveContainer>


</div>








{/* 5 На смене */}

<div className="bg-[#014d42] p-5 rounded-2xl text-white">


<h3 className="mb-4 text-xl font-bold">
Персонал на смене
</h3>



<ResponsiveContainer width="100%" height={250}>


<PieChart>


<Pie

data={staffData}

dataKey="value"

outerRadius={80}

label

>


{
staffData.map((item,index)=>(

<Cell

key={index}

fill={COLORS[index]}

/>

))
}


</Pie>


<Tooltip/>


</PieChart>


</ResponsiveContainer>


</div>


</div>


)

}