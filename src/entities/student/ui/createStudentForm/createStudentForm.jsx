import { useDispatch } from "react-redux";
import { addStudent } from "../../model/studentSlice";

export function CreateStudentForm({ data }) {
    const dispatch = useDispatch();

    function createStudent(e) {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        const student = {
            firstName: formData.get("firstName"),
            lastName: formData.get("lastName"),
            middleName: formData.get("middleName"),

            phone: formData.get("phone"),
            email: formData.get("email"),

            birthDate: formData.get("birthDate"),
            gender: formData.get("gender"),
            address: formData.get("address"),
            education: formData.get("education"),

            groupId: Number(formData.get("groupId")),
            courseId: Number(formData.get("courseId")),

            status: formData.get("status"),
            enrollmentDate: formData.get("enrollmentDate"),

            parent: {
                name: formData.get("parentName"),
                phone: formData.get("parentPhone"),
                relationship: formData.get("relationship"),
            },
            statistics: {},
            // grades: []
        };

        console.log("Новый студент:", student);

        dispatch(addStudent(student))

        console.log("Студент успешно создан!");
        
    }

    return (
        <form
            onSubmit={createStudent}
            className="space-y-6"
        >
            {/* =====================================================
                ОСНОВНАЯ ИНФОРМАЦИЯ
            ====================================================== */}

            <section>
                <div className="mb-4">
                    <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
                        Основная информация
                    </h2>

                    <p className="text-sm text-gray-500">
                        Заполните личные данные студента
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

                    {/* Имя */}
                    <div>
                        <label
                            htmlFor="firstName"
                            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
                        >
                            Имя
                        </label>

                        <input
                            id="firstName"
                            name="firstName"
                            type="text"
                            placeholder="Например, Али"
                            className="w-full rounded-md border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                        />
                    </div>

                    {/* Фамилия */}
                    <div>
                        <label
                            htmlFor="lastName"
                            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
                        >
                            Фамилия
                        </label>

                        <input
                            id="lastName"
                            name="lastName"
                            type="text"
                            placeholder="Например, Каримов"
                            className="w-full rounded-md border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                        />
                    </div>

                    {/* Отчество */}
                    <div>
                        <label
                            htmlFor="middleName"
                            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
                        >
                            Отчество
                        </label>

                        <input
                            id="middleName"
                            name="middleName"
                            type="text"
                            placeholder="Например, Рустамович"
                            className="w-full rounded-md border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                        />
                    </div>

                    {/* Телефон */}
                    <div>
                        <label
                            htmlFor="phone"
                            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
                        >
                            Телефон
                        </label>

                        <input
                            id="phone"
                            name="phone"
                            type="tel"
                            placeholder="+992 90 000 00 00"
                            className="w-full rounded-md border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label
                            htmlFor="email"
                            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
                        >
                            Email
                        </label>

                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="student@example.com"
                            className="w-full rounded-md border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                        />
                    </div>

                    {/* Дата рождения */}
                    <div>
                        <label
                            htmlFor="birthDate"
                            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
                        >
                            Дата рождения
                        </label>

                        <input
                            id="birthDate"
                            name="birthDate"
                            type="date"
                            className="w-full rounded-md border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                        />
                    </div>

                    {/* Пол */}
                    <div>
                        <label
                            htmlFor="gender"
                            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
                        >
                            Пол
                        </label>

                        <select
                            id="gender"
                            name="gender"
                            defaultValue=""
                            className="w-full rounded-md border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                        >
                            <option value="">
                                Выберите пол
                            </option>

                            <option value="male">
                                Мужской
                            </option>

                            <option value="female">
                                Женский
                            </option>
                        </select>
                    </div>

                    {/* Адрес */}
                    <div>
                        <label
                            htmlFor="address"
                            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
                        >
                            Адрес
                        </label>

                        <input
                            id="address"
                            name="address"
                            type="text"
                            placeholder="г. Душанбе"
                            className="w-full rounded-md border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                        />
                    </div>

                    {/* Образование */}
                    <div>
                        <label
                            htmlFor="education"
                            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
                        >
                            Образование
                        </label>

                        <input
                            id="education"
                            name="education"
                            type="text"
                            placeholder="11 класс"
                            className="w-full rounded-md border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                        />
                    </div>

                </div>
            </section>

            {/* =====================================================
                ОБУЧЕНИЕ
            ====================================================== */}

            <section className="border-t border-gray-100 pt-6 dark:border-gray-800">

                <div className="mb-4">
                    <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
                        Обучение
                    </h2>

                    <p className="text-sm text-gray-500">
                        Укажите курс и группу студента
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                    {/* Группа */}
                    <div>
                        <label
                            htmlFor="groupId"
                            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
                        >
                            Группа
                        </label>

                        <select
                            id="groupId"
                            name="groupId"
                            defaultValue=""
                            className="w-full rounded-md border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                        >
                            <option value="">
                                Выберите группу
                            </option>

                            {data?.groups?.map((group) => (
                                <option
                                    key={group.id}
                                    value={group.id}
                                >
                                    {group.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Курс */}
                    <div>
                        <label
                            htmlFor="courseId"
                            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
                        >
                            Курс
                        </label>

                        <select
                            id="courseId"
                            name="courseId"
                            defaultValue=""
                            className="w-full rounded-md border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                        >
                            <option value="">
                                Выберите курс
                            </option>

                            {data?.courses?.map((course) => (
                                <option
                                    key={course.id}
                                    value={course.id}
                                >
                                    {course.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Статус */}
                    <div>
                        <label
                            htmlFor="status"
                            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
                        >
                            Статус
                        </label>

                        <select
                            id="status"
                            name="status"
                            defaultValue="active"
                            className="w-full rounded-md border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                        >
                            <option value="active">
                                Активный
                            </option>

                            <option value="inactive">
                                Неактивный
                            </option>

                            <option value="graduated">
                                Выпустился
                            </option>
                        </select>
                    </div>

                    {/* Дата поступления */}
                    <div>
                        <label
                            htmlFor="enrollmentDate"
                            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
                        >
                            Дата поступления
                        </label>

                        <input
                            id="enrollmentDate"
                            name="enrollmentDate"
                            type="date"
                            className="w-full rounded-md border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                        />
                    </div>

                </div>
            </section>

            {/* =====================================================
                РОДИТЕЛЬ
            ====================================================== */}

            <section className="border-t border-gray-100 pt-6 dark:border-gray-800">

                <div className="mb-4">
                    <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
                        Родитель / представитель
                    </h2>

                    <p className="text-sm text-gray-500">
                        Контактная информация родителя студента
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

                    {/* ФИО */}
                    <div>
                        <label
                            htmlFor="parentName"
                            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
                        >
                            ФИО родителя
                        </label>

                        <input
                            id="parentName"
                            name="parentName"
                            type="text"
                            placeholder="Каримов Рустам"
                            className="w-full rounded-md border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                        />
                    </div>

                    {/* Телефон */}
                    <div>
                        <label
                            htmlFor="parentPhone"
                            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
                        >
                            Телефон
                        </label>

                        <input
                            id="parentPhone"
                            name="parentPhone"
                            type="tel"
                            placeholder="+992 90 000 00 00"
                            className="w-full rounded-md border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                        />
                    </div>

                    {/* Родство */}
                    <div>
                        <label
                            htmlFor="relationship"
                            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
                        >
                            Родство
                        </label>

                        <select
                            id="relationship"
                            name="relationship"
                            defaultValue=""
                            className="w-full rounded-md border border-gray-200 bg-white px-4 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                        >
                            <option value="">
                                Выберите
                            </option>

                            <option value="отец">
                                Отец
                            </option>

                            <option value="мать">
                                Мать
                            </option>

                            <option value="брат">
                                Брат
                            </option>

                            <option value="сестра">
                                Сестра
                            </option>

                            <option value="опекун">
                                Опекун
                            </option>
                        </select>
                    </div>

                </div>
            </section>

            {/* =====================================================
                ФОТО
            ====================================================== */}

            <section className="border-t border-gray-100 pt-6 dark:border-gray-800">

                <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
                    Фотография
                </h2>

                <div className="mt-4 flex items-center gap-5">

                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-100 text-sm text-gray-400 dark:bg-gray-800">
                        Фото
                    </div>

                    <div>
                        <button
                            type="button"
                            className="rounded-md border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
                        >
                            Загрузить фото
                        </button>

                        <p className="mt-2 text-xs text-gray-400">
                            PNG, JPG до 5 MB
                        </p>
                    </div>

                </div>
            </section>

            {/* =====================================================
                BUTTONS
            ====================================================== */}

            <div className="flex items-center justify-end gap-3 border-t border-gray-100 pt-6 dark:border-gray-800">

                <button
                    type="button"
                    className="rounded-md border border-gray-200 px-5 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
                >
                    Отмена
                </button>

                <button
                    type="submit"
                    className="rounded-md bg-blue-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                >
                    Создать студента
                </button>

            </div>

        </form>
    );
}