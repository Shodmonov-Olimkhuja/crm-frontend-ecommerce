import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchStudentById, clearSelectedStudent } from "../../../entities/student/model/studentSlice";
import { fetchGroupById } from "../../../entities/group/model/groupSlice";
import { fetchCourseById } from "../../../entities/course/model/courseSlice";
import { fetchTeacherById } from "../../../entities/teachers/model/teacherSlice";
import ProfileHeader from "../../../entities/student/ui/ProfileHeader";
import ProfileStudentInformation from "../../../entities/student/ui/ProfileStudentInformation";
import HeaderProfile from "../../../entities/student/ui/HeaderProfile";
import Education from "../../../entities/student/ui/Education";
import GradesChart from "../../../entities/student/ui/GradesChart";
import Attendance from "../../../entities/student/ui/Attendance";
import { FaEllipsisH } from "react-icons/fa";

export default function AdminStudentProfile() {

    const dispatch = useDispatch()
    const { id } = useParams();

    const { selectedStudent, loading: loadingStudent, error: errorStudent } = useSelector((state) => state.students);
    const { selectedGroup, loading: loadingGroup } = useSelector((state) => state.groups)
    const { selectedCourse, loading: loadingCourse } = useSelector((state) => state.courses)
    const { selectedTeacher, loading: loadingTeacher } = useSelector((state) => state.teachers)

    useEffect(() => {
        dispatch(fetchStudentById(id))

        // Не показываем данные предыдущего студента при переходе на другой профиль
        return () => { dispatch(clearSelectedStudent()) }
    }, [id, dispatch])

    useEffect(() => {
        if (!selectedStudent) return
        dispatch(fetchGroupById(selectedStudent?.groupId))
        dispatch(fetchCourseById(selectedStudent?.courseId))
    }, [selectedStudent, dispatch])

    useEffect(() => {
        if (!selectedGroup) return
        dispatch(fetchTeacherById(selectedGroup.teacherId))
    }, [selectedGroup, dispatch])

    // loadingStudent учитываем только пока данных нет: при редактировании страница не должна мигать лоадером
    if ((loadingStudent && !selectedStudent) || loadingGroup || loadingCourse || loadingTeacher) {
        return <div>Загрузка данных ...</div>;
    }
    // Ошибка группы/курса/ментора не должна скрывать весь профиль — эти блоки покажут «—»
    if (errorStudent && !selectedStudent) {
        return <div>{errorStudent}</div>;
    }
    if (!selectedStudent) return <div>Студент не найден</div>;

    const gradeScore = selectedStudent.grades?.map(score => score.score) ?? [];
    const gradeDate = selectedStudent.grades?.map(date => date.date) ?? [];


    return (
        <div key={selectedStudent.id} className="space-y-5">

            <HeaderProfile
                selectedStudent={selectedStudent}
            />
            <ProfileHeader
                selectedStudent={selectedStudent}
                selectedGroup={selectedGroup}
                selectedCourse={selectedCourse}
            />
            <ProfileStudentInformation
                selectedStudent={selectedStudent}
            />
            <Education
                selectedGroup={selectedGroup}
                selectedCourse={selectedCourse}
                selectedTeacher={selectedTeacher}
            />
            <GradesChart
                gradeScore={gradeScore}
                gradeDate={gradeDate}
            />

            <Attendance
                selectedStudent={selectedStudent.grades ?? []}
            />

            <div className=" rounded-2xl border border-gray-200 bg-white p-6 shadow-sm " >
                <div className=" flex items-center justify-between ">
                    <div>
                        <h3 className="font-semibold text-gray-900">
                            Заметки
                        </h3>
                        <p className="mt-1 text-sm text-gray-400">
                            Внутренняя информация о студенте
                        </p>
                    </div>
                    <button type="button" className=" flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition hover:bg-gray-100 hover:text-gray-900 " >
                        <FaEllipsisH />
                    </button>
                </div>
                <div className=" mt-5 rounded-xl bg-gray-50 p-4 " >
                    <p className="text-sm leading-6 text-gray-600">
                        Студент хорошо показывает себя на занятиях.
                        Активно участвует в практических заданиях.
                        Рекомендуется больше внимания уделить JavaScript
                        и работе с API.
                    </p>
                </div>
            </div>
        </div>
    );
}