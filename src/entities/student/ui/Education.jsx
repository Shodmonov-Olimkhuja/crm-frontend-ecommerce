import { FaBookOpen, FaCalendarAlt, FaChalkboardTeacher, FaLayerGroup } from "react-icons/fa";
import EducationCard from "./EducationCard";

export default function Education({ selectedGroup, selectedCourse, selectedTeacher }) {


    if (!selectedTeacher || !selectedCourse || !selectedGroup) return <div> Студент не найден! </div>

    return (
        <div className=" rounded-2xl border border-gray-200 bg-white p-6 shadow-sm " >
            <div className=" flex items-center justify-between ">
                <div>
                    <h3 className="font-semibold text-gray-900">
                        Обучение
                    </h3>
                    <p className="mt-1 text-sm text-gray-400">
                        Информация об обучении студента
                    </p>
                </div>
                <FaBookOpen
                    className="text-gray-300"
                    size={20}
                />
            </div>

            <div className=" mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 ">
                <EducationCard
                    icon={<FaBookOpen />}
                    title="Курс"
                    value={selectedCourse?.name}
                    className="text-[#007ac0] hover:text-[#007ac0c2] cursor-pointer hover:underline"
                />
                <EducationCard
                    icon={<FaLayerGroup />}
                    title="Группа"
                    value={selectedGroup?.name}
                    className="text-[#007ac0] hover:text-[#007ac0c2] cursor-pointer hover:underline"
                />
                <EducationCard
                    icon={<FaChalkboardTeacher />}
                    title="Ментор"
                    value={`${selectedTeacher?.firstName} ${selectedTeacher?.lastName}`}
                    className="text-[#007ac0] hover:text-[#007ac0c2] cursor-pointer hover:underline"
                />
                <EducationCard
                    icon={<FaCalendarAlt />}
                    title="Дата начала"
                    value="12-09-2026"
                />
            </div>
        </div>
    )
}