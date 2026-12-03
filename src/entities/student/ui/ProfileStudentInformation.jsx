import ContactItem from "./ContactItem";
import InfoItem from "./InfoItem"

import {
    FaArrowLeft,
    FaEdit,
    FaPhone,
    FaEnvelope,
    FaMapMarkerAlt,
    FaCalendarAlt,
    FaUserGraduate,
    FaChalkboardTeacher,
    FaLayerGroup,
    FaBookOpen,
    FaCheckCircle,
    FaClock,
    FaTimesCircle,
    FaMoneyBillWave,
    FaEllipsisH,
} from "react-icons/fa";


export default function ProfileStudentInformation({ selectedStudent }) {
    
    return (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3" >
            <div className=" rounded-2xl border border-gray-200 bg-white p-6 shadow-sm xl:col-span-2">
                <div className="flex items-center justify-between" >
                    <div>
                        <h3 className="font-semibold text-gray-900"> Личная информация </h3>
                        <p className="mt-1 text-sm text-gray-400"> Основные данные студента </p>
                    </div>
                    <FaUserGraduate
                        className="text-gray-300"
                        size={20}
                    />
                </div>
                <div className=" mt-6 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 " >
                    <InfoItem
                        icon={<FaUserGraduate />}
                        label="Имя"
                        value={`${selectedStudent.lastName} ${selectedStudent.firstName}`}
                    />

                    <InfoItem
                        icon={<FaUserGraduate />}
                        label="Фамилия"
                        value={selectedStudent.middleName}
                    />

                    <InfoItem
                        icon={<FaUserGraduate />}
                        label="Класс/Курс"
                        value={selectedStudent.education}
                    />

                    <InfoItem
                        icon={<FaEnvelope />}
                        label="Email"
                        value={selectedStudent.email}
                    />

                    <InfoItem
                        icon={<FaPhone />}
                        label="Телефон"
                        value={selectedStudent.phone}
                    />

                    <InfoItem
                        icon={<FaCalendarAlt />}
                        label="Дата рождения"
                        value={selectedStudent.birthDate}
                    />

                    <InfoItem
                        icon={<FaUserGraduate />}
                        label="Пол"
                        value={`${selectedStudent.gender == 'male' ? "Мужчина" : "Женщина"}`}
                    />

                    <InfoItem
                        icon={<FaMapMarkerAlt />}
                        label="Адрес"
                        value={selectedStudent.address}
                    />

                    <InfoItem
                        icon={<FaCalendarAlt />}
                        label="Дата регистрации"
                        value={selectedStudent.enrollmentDate}
                    />
                </div>
            </div>

            <div
                className="
                        rounded-2xl
                        border
                        border-gray-200
                        bg-white
                        p-6
                        shadow-sm
                    "
            >

                <h3 className="font-semibold text-gray-900">

                    Контакты

                </h3>

                <p className="mt-1 text-sm text-gray-400">

                    Связь со студентом

                </p>


                <div className="mt-6 space-y-5">

                    <ContactItem
                        icon={<FaPhone />}
                        title="Свой: Телефон"
                        value={selectedStudent.phone}
                    />

                    <ContactItem
                        icon={<FaPhone />}
                        title={`Телефон: ${selectedStudent.parent.relationship} - ${selectedStudent.parent.name}`}
                        value={selectedStudent.parent.phone}
                    />


                    <ContactItem
                        icon={<FaEnvelope />}
                        title="Email"
                        value={selectedStudent.email}
                    />


                    <ContactItem
                        icon={<FaMapMarkerAlt />}
                        title="Адрес"
                        value={selectedStudent.address}
                    />

                </div>

            </div>

        </div>
    )
}