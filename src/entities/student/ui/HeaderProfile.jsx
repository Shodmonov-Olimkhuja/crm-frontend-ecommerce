import { FaArrowLeft, FaEdit } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Button from "../../../shared/ui/Button/Button";
import ButtonIcon from "../../../shared/ui/Button/ButtonIcon";
import CreateStudentModal from "../../../shared/ui/Modal/CreateStudentModal";
import { useState } from "react";

export default function HeaderProfile({ selectedStudent }) {
    const navigate = useNavigate()
    const [dialog, setDialog] = useState(false)
    function OpenDialog() {
        setDialog(!dialog)
    }
    function CloseDialog() {
        setDialog(false)
    }

    return (
        <div className=" flex flex-col justify-between gap-4 md:flex-row md:items-center " >
            <div className="flex items-center gap-4">
                <ButtonIcon onClick={() => navigate("/students")} obj={{
                    icon: <FaArrowLeft size={14} />
                }} />
                <div>
                    <h1 className="text-md font-bold text-gray-900">
                        Профиль: <span className="font-bold text-[#007ac0c2] italic underline"> {selectedStudent.lastName} {selectedStudent.firstName} {selectedStudent.middleName} </span>
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Личная информация и обучение
                    </p>
                </div>
            </div>
            <Button onClick={OpenDialog} icon={<FaEdit size={13} />} title={"Редактировать"} />
            <CreateStudentModal onClick={CloseDialog} obj={{
                type: "UpdateStudent",
                dialog,
                title: "Изминение студент",
                subtitle: "Изминение профиля студента",
                selectedStudent
            }} />
        </div>
    )
}