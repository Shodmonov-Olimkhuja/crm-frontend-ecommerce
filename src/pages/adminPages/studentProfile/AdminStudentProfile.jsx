import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getStudentById } from "../../../entities/student/api/studentApi";
import { fetchStudentById } from "../../../entities/student/model/studentSlice";
import { fetchGroupById, fetchGroups } from "../../../entities/group/model/groupSlice";
import { fetchCourseById, fetchCourses } from "../../../entities/course/model/courseSlice";
import { fetchTeacherById, fetchTeachers } from "../../../entities/teachers/model/teacherSlice";
import ProfileHeader from "../../../entities/student/ui/ProfileHeader";
import ProfileStudentInformation from "../../../entities/student/ui/ProfileStudentInformation";
import HeaderProfile from "../../../entities/student/ui/HeaderProfile";
import Education from "../../../entities/student/ui/Education";
import GradesChart from "../../../entities/student/ui/GradesChart";
import Attendance from "../../../entities/student/ui/Attendance";
import { FaEllipsisH } from "react-icons/fa";

export default function AdminStudentProfile() {

    const navigate = useNavigate();
    const dispatch = useDispatch()
    const { id } = useParams();

    const { selectedStudent, loadingStudent, errorStudent } = useSelector((state) => state.students);
    const { selectedGroup, loadingGroup, errorGroup } = useSelector((state) => state.groups)
    const { selectedCourse, loadingCourse, errorCourse } = useSelector((state) => state.courses)
    const { selectedTeacher, loadingTeacher, errorTeacher } = useSelector((state) => state.teachers)

    useEffect(() => {
        dispatch(fetchStudentById(id))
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

    if (loadingStudent || loadingGroup || loadingCourse || loadingTeacher) return <div>Загрузка дыннах ...</div>;
    if (errorStudent || errorGroup || errorCourse || errorTeacher) return <div>{errorStudent}</div>;
    if (!selectedStudent) return <div>Студент не найден</div>;

    const gradeScore = selectedStudent.grades?.map(score => score.score);
    const gradeDate = selectedStudent.grades?.map(date => date.date);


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
                selectedStudent={selectedStudent.grades}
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