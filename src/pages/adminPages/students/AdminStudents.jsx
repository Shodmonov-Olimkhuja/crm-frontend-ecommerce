import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaPlus, FaUserGraduate } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { fetchStudents } from "../../../entities/student/model/studentSlice";
import { fetchGroups } from "../../../entities/group/model/groupSlice";
import { fetchCourses } from "../../../entities/course/model/courseSlice";
import StudentTable from "../../../widgets/studentTable/ui/StudentTable";
import Button from "../../../shared/ui/Button/Button";
import KPICard from "../../../shared/ui/Card/KPICard";
import CreateStudentModal from "../../../shared/ui/Modal/CreateStudentModal";
import Chart from "react-apexcharts";
import LoaderSpinner from "../../../shared/ui/LoaderSpinner/LoaderSpinner";



export default function AdminStudents() {

    const navigate = useNavigate();
    const dispatch = useDispatch()

    const [dialog, setDialog] = useState(false)

    const { students, loading, error } = useSelector(state => state.students)
    const { groups } = useSelector(state => state.groups)
    const { courses } = useSelector(state => state.courses)

    useEffect(() => {
        dispatch(fetchStudents())
        dispatch(fetchGroups())
        dispatch(fetchCourses())
    }, [dispatch])

    if (loading) return <div className="flex justify-center items-center min-h-[70vh]"> <LoaderSpinner/> </div>
    if (error) return <div>{error}</div>

    // let gradeStatus = []
    // const grades = students.map(e => e.grades)
    // for (let i = 0; i < grades.length; i++) {
    //     for (let j = 0; j < grades[i].length; j++) {
    //         gradeStatus.push(grades[i][j])
    //     }
    // }
    // gradeStatus = gradeStatus.map(status => status.status)
    // const present = gradeStatus.filter(present => present === "Присутствовал")
    // const atendance = ((present.length) * 100) / (gradeStatus.length)


    // const chartSeries = students.map((student) => ({
    //     name: `${student.firstName} ${student.lastName}`,
    //     data: student.grades,
    // }));    
    // const chartColors = [
    //     "#2563EB",
    //     "#16A34A",
    //     "#9333EA",
    //     "#EA580C",
    //     "#DB2777",
    //     "#0891B2",
    //     "#CA8A04",
    //     "#4F46E5",
    // ];
    // const chartOptions = {
    //     chart: {
    //         type: "line",
    //         height: 400,
    //         toolbar: {
    //             show: false,
    //         },
    //         zoom: {
    //             enabled: false,
    //         },
    //     },
    //     colors: chartColors,
    //     stroke: {
    //         curve: "smooth",
    //         width: 3,
    //     },
    //     markers: {
    //         size: 4,
    //         strokeWidth: 2,
    //         hover: {
    //             size: 6,
    //         },
    //     },
    //     dataLabels: {
    //         enabled: false,
    //     },
    //     xaxis: {
    //         categories: [
    //             "10.06",
    //             "17.06",
    //             "24.06",
    //             "01.07",
    //             "08.07",
    //             "15.07",
    //             "22.07",
    //             "29.07",
    //             "05.08",
    //             "12.08",
    //         ],
    //         labels: {
    //             style: {
    //                 colors: "#9CA3AF",
    //                 fontSize: "12px",
    //             },
    //         },
    //         axisBorder: {
    //             show: false,
    //         },
    //         axisTicks: {
    //             show: false,
    //         },
    //     },
    //     yaxis: {
    //         min: 0,
    //         max: 100,
    //         tickAmount: 5,
    //         labels: {
    //             formatter: (value) => {
    //                 return Math.round(value);
    //             },
    //             style: {
    //                 colors: "#9CA3AF",
    //                 fontSize: "12px",
    //             },
    //         },
    //     },
    //     grid: {
    //         borderColor: "#F3F4F6",
    //         strokeDashArray: 4,
    //     },
    //     legend: {
    //         position: "bottom",
    //         horizontalAlign: "left",
    //         fontSize: "13px",
    //         markers: {
    //             width: 10,
    //             height: 10,
    //             radius: 10,
    //         },
    //         itemMargin: {
    //             horizontal: 10,
    //             vertical: 8,
    //         },
    //     },
    //     tooltip: {
    //         shared: true,
    //         y: {
    //             formatter: (value) => {
    //                 return `${value} баллов`;
    //             },
    //         },
    //     },
    // };

    {/* <div
                    className="
                    rounded-2xl
                    border
                    border-gray-200
                    bg-white
                    p-6
                    shadow-sm
                "
                >

                    <div
                        className="
                        flex
                        flex-col
                        justify-between
                        gap-4
                        md:flex-row
                        md:items-center
                    "
                    >

                        <div>

                            <h2 className="text-lg font-semibold text-gray-900">

                                Успеваемость студентов

                            </h2>


                            <p className="mt-1 text-sm text-gray-400">

                                Динамика оценок всех студентов

                            </p>

                        </div>


                        <div
                            className="
                            rounded-xl
                            bg-gray-50
                            px-5
                            py-3
                        "
                        >

                            <p className="text-xs text-gray-400">

                                Студентов

                            </p>


                            <p className="mt-1 text-lg font-bold text-gray-900">

                                {students.length}

                            </p>

                        </div>

                    </div>


                    <div className="mt-5">

                        <Chart
                            options={chartOptions}
                            series={chartSeries}
                            type="line"
                            height={400}
                        />

                    </div>

     </div> */}


    return (
        <div>
            <div className="space-y-5">
                <div className=" flex flex-col justify-between gap-4 md:flex-row md:items-center" >
                    <div>
                        <h1 className="text-md font-bold text-gray-900">
                            Студенты
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            Управление студентами школы
                        </p>
                    </div>
                    <Button onClick={() => { setDialog(!dialog) }} icon={<FaPlus size={13} />} title={"Добавить студента"} />
                </div>
                <CreateStudentModal onClick={() => { setDialog(false) }} obj={{
                    type: "CreateStudent",
                    dialog,
                    title: "Новый студент",
                    subtitle: "Создание профиля студента",
                    data: {
                        groups, courses
                    }
                }} />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" >
                    <KPICard obj={{
                        title: "Всего студентов",
                        value: students.length,
                        icon: <FaUserGraduate />,
                        bgColor: "bg-white"
                    }}
                    />
                    <KPICard obj={{
                        title: "Активные",
                        value: students.filter(
                            (student) =>
                                student.status === "active"
                        ).length,
                        icon: <FaUserGraduate />,
                        bgColor: "bg-white"
                    }}
                    />
                    {/* <KPICard
                        obj={{
                            title: "Средняя посещаемость",
                            value: Number(atendance.toFixed(2)),
                            suffix: "%",
                            icon: <FaUserGraduate />,
                            bgColor:
                                atendance <= 50
                                    ? "bg-red-50 text-red-500"
                                    : atendance <= 75
                                        ? "bg-yellow-50 text-yellow-500"
                                        : "bg-green-50 text-green-500",
                        }}
                    /> */}
                    <KPICard obj={{
                        title: "Группы",
                        value: new Set(
                            students.map(
                                (student) => student.group)
                        ).size,
                        icon: < FaUserGraduate />,
                        bgColor: "bg-white"
                    }}
                    />
                </div>

                <StudentTable
                    students={students}
                    groups={groups}
                    courses={courses}
                />
            </div>
        </div>

    );
}