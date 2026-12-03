import QuickInfo from "./QuickInfo";

export default function ProfileHeader({ selectedStudent, selectedGroup, selectedCourse }) {
    
    if(!selectedStudent || !selectedGroup || !selectedCourse) return <div>Студент не найден!</div>
    
    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm" >
            <div
                className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between" >
                <div className="flex items-center gap-5">
                    <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl text-2xl font-bold text-white" >
                        <img className="object-cover" src={selectedStudent?.avatar} alt="" />
                    </div>
                    <div>
                        <div className=" flex flex-wrap items-center gap-3" >
                            <h2 className="text-2xl font-bold text-gray-900">
                                {selectedStudent?.lastName} {selectedStudent?.firstName} {selectedStudent?.middleName}
                            </h2>
                            <span className=" rounded-lg bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700" >
                                {selectedStudent?.status}
                            </span>
                        </div>
                        <p className="mt-2 text-sm text-gray-500"> Студент · 987 </p>
                        <p className="mt-1 text-xs text-gray-400"> ID студента: #741 </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" >
                    <QuickInfo
                        title="Группа"
                        value={selectedGroup?.name}
                        className="text-[#007ac0] hover:text-[#007ac0c2] cursor-pointer hover:underline"
                    />
                    <QuickInfo
                        title="Курс"
                        value={selectedCourse?.name}
                        className="text-[#007ac0] hover:text-[#007ac0c2] cursor-pointer hover:underline"
                    />
                    <QuickInfo
                        title="Посещаемость"
                        value="78%"
                    />
                    <QuickInfo
                        title="Долг"
                        value="78$"
                    />
                </div>
            </div>
        </div>
    )
}