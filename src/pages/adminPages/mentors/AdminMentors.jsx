import { useEffect, useMemo, useState } from "react";
// Стили css / icon lucide-react
import "./AdminMentors.css";
import { Search, Plus, BookOpen, GraduationCap, UserCheck, UserX, } from "lucide-react";
// Компоненты
import Button from "../../../shared/ui/Button/Button";
import KPICard from "../../../shared/ui/Card/KPICard";
import AppSnackbar from "../../../shared/ui/Snackbar/AppSnackbar";
import LoaderSpinner from "../../../shared/ui/LoaderSpinner/LoaderSpinner";
import CardMentor from "../../../entities/teachers/ui/CardMentor/CardMentor";
import Title from "../../../shared/ui/Title/Title";
// Для использование Redux / store
import { useDispatch, useSelector } from "react-redux";
import { fetchTeachers } from "../../../entities/teachers/model/teacherSlice";
import Modal from "../../../shared/ui/Modal/Modal";
import CreateMentor from "../../../features/mentors/create-mentor/CreateMentor";
import UpdateMentor from "../../../features/mentors/update-mentor/UpdateMentor";
import DeleteMentor from "../../../features/mentors/delete-mentor/DeleteMentor";


export default function AdminMentors() {

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [specializationFilter, setSpecializationFilter] = useState("all");
    const [activeModal, setActiveModal] = useState(null)
    const [selectedMentor, setSelectedMentor] = useState(null)

    const dispatch = useDispatch();
    const { teachers, loading, error } = useSelector((state) => state.teachers);

    const handleCreateMentor = () => {
        setSelectedMentor(null)
        setActiveModal('create')
    }
    const handleDeleteMentor = (product) => {
        setActiveModal('delete')
        setSelectedMentor(product)
    }
    const handleEditMentor = (mentor) => {
        setActiveModal('edit')
        setSelectedMentor(mentor)
    }
    const handleCloseModal = () => {
        setActiveModal(null)
        setSelectedMentor(null)
    }



    useEffect(() => {
        dispatch(fetchTeachers());
    }, [dispatch]);

    const filteredTeachers = useMemo(() => {
        return teachers.filter((teacher) => {
            const fullName = `${teacher.name ?? ""} ${teacher.surname ?? ""}`
                .toLowerCase();

            const searchValue = search.toLowerCase();

            const matchesSearch =
                fullName.includes(searchValue) ||
                teacher.email?.toLowerCase().includes(searchValue) ||
                teacher.phone?.includes(searchValue) ||
                teacher.specialization?.toLowerCase().includes(searchValue);

            const matchesSpecialization =
                specializationFilter === "all" ||
                teacher.specialization === specializationFilter;

            /*
                Если в твоём API пока нет status,
                считаем ментора активным.
            */

            const teacherStatus = teacher.status || "active";

            const matchesStatus =
                statusFilter === "all" ||
                teacherStatus === statusFilter;

            return (
                matchesSearch &&
                matchesSpecialization &&
                matchesStatus
            );
        });
    }, [
        teachers,
        search,
        statusFilter,
        specializationFilter,
    ]);

    /*
        ================================
        SPECIALIZATIONS
        ================================
    */

    const specializations = [
        ...new Set(
            teachers
                .map((teacher) => teacher.specialization)
                .filter(Boolean)
        ),
    ];

    /*
        ================================
        DELETE
        ================================
    */

    const KPICardObj = [
        {
            title: "Всего менторов",
            value: teachers.length,
            icon: <GraduationCap size={22} />,
            bgColor: "bg-white"
        },
        {
            title: "Активные",
            value: teachers.filter(e => e.status == 'active').length,
            icon: <UserCheck size={22} />,
            bgColor: "bg-white"
        },
        {
            title: "Неактивные",
            value: teachers.filter(e => e.status == 'inactive').length,
            icon: <UserX size={22} />,
            bgColor: "bg-white"
        },
        {
            title: "Активные группы ( Скоро появится! )",
            value: 0,
            icon: <BookOpen size={22} />,
            bgColor: "bg-gray-200"
        }


    ]

    if (loading) {
        return <div className="flex justify-center items-center min-h-[70vh]"> {<LoaderSpinner />} </div>
    }
    if (error) {
        return <AppSnackbar title={error} icon={"warning"} />
    }

    return (
        <div className="flex flex-col gap-5 mentors-page">

            <Modal
                open={activeModal === 'create' || activeModal === 'edit'}
                onClose={handleCloseModal}
                title={
                    activeModal === 'create'
                        ? "Добавить нового ментора"
                        : "Редактировать ментора"
                }
            >
                {
                    activeModal === 'create' && (
                        <CreateMentor onClose={handleCloseModal} />
                    )}
                {
                    activeModal === 'edit' && (
                        <UpdateMentor key={selectedMentor?.id} mentor={selectedMentor} onClose={handleCloseModal} />
                    )
                }

            </Modal>

            <Modal
                open={activeModal === 'delete'}
                onClose={handleCloseModal}
                title="Удалить ментора?"
                variant="confirm"
            >
                {selectedMentor && (
                    <DeleteMentor mentor={selectedMentor} onClose={handleCloseModal} />
                )}
            </Modal>

            <div className=" flex flex-col justify-between gap-4 md:flex-row md:items-center" >
                <Title title="Менторы" description="Управление менторами школы" />
                <Button onClick={handleCreateMentor} icon={< Plus size={13} />} title={"Добавить ментора"} />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" >
                {
                    KPICardObj.map((e, i) => {
                        return (
                            <KPICard key={i} obj={{
                                title: e.title,
                                value: e.value,
                                icon: e.icon,
                                bgColor: e.bgColor
                            }}
                            />
                        )
                    })
                }
            </div>

            {/* =====================================
                FILTERS
            ===================================== */}

            <div className="mentor-filters">

                <div className="mentor-search">

                    <Search size={19} />

                    <input
                        type="text"
                        placeholder="Поиск ментора..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>


                <select
                    value={statusFilter}
                    onChange={(e) =>
                        setStatusFilter(e.target.value)
                    }
                >
                    <option value="all">
                        Все статусы
                    </option>

                    <option value="active">
                        Активные
                    </option>

                    <option value="inactive">
                        Неактивные
                    </option>
                </select>


                <select
                    value={specializationFilter}
                    onChange={(e) =>
                        setSpecializationFilter(e.target.value)
                    }
                >

                    <option value="all">
                        Все специализации
                    </option>

                    {specializations.map((specialization) => (
                        <option
                            key={specialization}
                            value={specialization}
                        >
                            {specialization}
                        </option>
                    ))}

                </select>

            </div>


            {/* =====================================
                RESULT COUNT
            ===================================== */}

            <div className="mentor-result">

                <span>
                    Найдено менторов:
                </span>

                <strong>
                    {filteredTeachers.length}
                </strong>

            </div>


            {/* =====================================
                LOADING
            ===================================== */}

            {loading && (
                <div className="mentor-loading">
                    Загрузка менторов...
                </div>
            )}


            {/* =====================================
                ERROR
            ===================================== */}

            {error && (
                <div className="mentor-error">
                    {error}
                </div>
            )}


            {/* =====================================
                EMPTY
            ===================================== */}

            {!loading && filteredTeachers.length === 0 && (

                <div className="mentor-empty">

                    <GraduationCap size={42} />

                    <h3>
                        Менторы не найдены
                    </h3>

                    <p>
                        Попробуйте изменить параметры поиска
                    </p>

                </div>

            )}

            <div className="mentors-grid">
                {filteredTeachers.toReversed() .map((teacher) => {
                    const teacherStatus =
                        teacher.status || "active";
                    return (
                        <CardMentor key={teacher.id} teacherStatus={teacherStatus} teacher={teacher} onEdit={handleEditMentor} onDelete={handleDeleteMentor} />
                    );
                })}
            </div>
        </div>
    );
}
