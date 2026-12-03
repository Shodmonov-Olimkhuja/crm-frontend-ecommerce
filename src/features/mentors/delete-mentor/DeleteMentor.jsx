import { useDispatch } from "react-redux";
import { removeTeacher } from "../../../entities/teachers/model/teacherSlice";

export default function DeleteMentor({ onClose, mentor }) {
    const dispatch = useDispatch();

    const handleDeleteMentor = async () => {
        try {
            await dispatch(removeTeacher(mentor.id)).unwrap();

            onClose();
        } catch (error) {
            console.error("Ошибка при удалении ментора:", error);
        }
    };

    return (
        <div>
            <p className="text-sm leading-6 text-slate-600">
                Вы точно хотите удалить ментора {mentor.name} {mentor.surname}?
            </p>
            <div className="mt-6 flex justify-end gap-3">
                <button
                    type="button"
                    onClick={onClose}
                    className="rounded-lg border border-slate-200 px-4 py-2 text-sm"
                > Нет </button>
                <button
                    type="button"
                    onClick={handleDeleteMentor}
                    className="rounded-lg bg-red-500 px-4 py-2 text-sm text-white"
                > Да, удалить </button>
            </div>
        </div>
    );
}
