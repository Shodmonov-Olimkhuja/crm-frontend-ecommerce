import Chart from "react-apexcharts";

export default function GradesChart({ gradeScore = [], gradeDate = [] }) {

    const gradeChart = {
        series: [
            {
                name: "Оценка",
                data: gradeScore,
            },
        ],
        options: {
            chart: {
                type: "line",
                toolbar: {
                    show: false,
                },
                zoom: {
                    enabled: false,
                },
            },
            stroke: {
                curve: "smooth",
                width: 3,
            },
            markers: {
                size: 5,
                strokeWidth: 2,
                hover: {
                    size: 7,
                },
            },
            dataLabels: {
                enabled: false,
            },
            xaxis: {
                categories: gradeDate,
                labels: {
                    style: {
                        colors: "#9CA3AF",
                        fontSize: "12px",
                    },
                },
                axisBorder: {
                    show: false,
                },
                axisTicks: {
                    show: false,
                },
            },
            yaxis: {
                min: 0,
                max: 100,
                tickAmount: 5,
                labels: {
                    formatter: (value) => {
                        return Math.round(value);
                    },
                    style: {
                        colors: "#9CA3AF",
                        fontSize: "12px",
                    },
                },
            },
            grid: {
                borderColor: "#F3F4F6",
                strokeDashArray: 4,
            },
            tooltip: {
                y: {
                    formatter: (value) => {
                        return `${value} баллов`;
                    },
                },
            },
            legend: {
                show: false,
            },
        },
    };
    
    const averageGrade = gradeScore.reduce((sum, grade) => sum + grade, 0 ) / gradeScore.length;
    const bestGradeScore = Math.max(...gradeScore)
    const lastGradeScore = gradeScore[gradeScore.length - 1]
    const firstGradeScore = gradeScore[0]
    const progress = lastGradeScore - firstGradeScore

    return (
        <div
            className=" rounded-2xl border border-gray-200 bg-white p-6 shadow-sm" >
            <div className=" flex flex-col justify-between gap-4 sm:flex-row sm:items-center ">
                <div>
                    <h3 className="font-semibold text-gray-900"> Успеваемость </h3>
                    <p className="mt-1 text-sm text-gray-400"> Динамика оценок студента </p>
                </div>
                <div className={`rounded-xl  px-5 py-3 ${averageGrade.toFixed(1) >= 70 ? "bg-green-100 text-[green]" : "bg-red-100 text-red-600"} `} >
                    <p className="text-xs"> Средняя оценка </p>
                    <p className="mt-1 text-xl font-bold text-gray-900">
                        {averageGrade.toFixed(1)}
                    </p>
                </div>
            </div>
            <div className="mt-6">
                <Chart
                    options={gradeChart.options}
                    series={gradeChart.series}
                    type="line"
                    height={320}
                />
            </div>

            <div className=" mt-4 flex flex-wrap gap-x-8 gap-y-3 border-t border-gray-100 pt-4 " >
                <div className="flex items-center gap-2">
                    <span className=" h-2.5 w-2.5 rounded-full bg-gray-900 " />
                    <span className="text-xs text-gray-500">
                        Оценка
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400">
                        Лучшая оценка:
                    </span>
                    <span className="text-xs font-semibold text-gray-900">
                        {bestGradeScore}
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400">
                        Последняя:
                    </span>
                    <span className="text-xs font-semibold text-gray-900">
                        {lastGradeScore}
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400">
                        Прогресс:
                    </span>
                    <span className={`text-xs font-semibold ${progress > 0 ? "text-[green]": "text-[red]"}`} >
                        {progress > 0 ? "+" : ""}
                        {progress}
                    </span>
                </div>
            </div>
        </div>
    )
}