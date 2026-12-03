import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

export default function ({ selectedStudent }) {

    const gradeStatus = selectedStudent.map(status => status.status);
    const present = gradeStatus.filter(present => present === "Присутствовал")
    const atendance = ((present.length) * 100) / (gradeStatus.length)

    return (
        <div className=" rounded-2xl border border-gray-200 bg-white p-6 shadow-sm " >
            <div className=" flex items-center justify-between " >
                <div>
                    <h3 className="font-semibold text-gray-900">
                        Посещаемость
                    </h3>
                    <p className="mt-1 text-sm text-gray-400">
                        История последних занятий
                    </p>
                </div>
                <div className="text-right">
                    <p className="text-2xl font-bold text-gray-900">
                        {atendance.toFixed(2)}%
                    </p>
                    <p className="text-xs text-gray-400">
                        {" / "}
                    </p>
                </div>
            </div>
            <div className="mt-6">
                <div
                    className=" h-2 overflow-hidden rounded-full bg-gray-100 "
                >
                    <div
                        className={`h-full rounded-full ${atendance.toFixed(2) <= 50 ? "bg-[red]" : atendance.toFixed(2) >= 50 && atendance.toFixed(2) <= 75 ? "bg-[yellow]" : "bg-[green]"}`}
                        style={{
                            width: `${atendance.toFixed(2)}%`,
                        }}
                    />
                </div>
            </div>
            <div className="mt-6 divide-y divide-gray-100">
                {selectedStudent.map((item) => (
                    <div key={`${item.date}-${item.subject}`} className=" flex items-center justify-between py-4 " >
                        <div className=" flex items-center gap-3 " >
                            <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.status === "Присутствовал" ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"}`} >
                                { item.status === "Присутствовал" ? <FaCheckCircle size={16} /> : <FaTimesCircle size={16} /> }
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-900">
                                    {item.subject}
                                </p>
                                <p className="mt-1 text-xs text-gray-400">
                                    {item.date}
                                </p>
                            </div>
                        </div>
                        <span className={` rounded-lg px-3 py-1.5 text-xs font-medium ${item.status === "Присутствовал" ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"} `} >
                            {item.status}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    )
}

