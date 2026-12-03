import { useState } from "react";
import { useDispatch } from "react-redux";
import { addStudent, editStudent } from "../../model/studentSlice";

// id групп/курсов могут быть числом (1) или строкой ("7ZtuYW6i_0A")
const toId = (value) => (value !== "" && !Number.isNaN(Number(value)) ? Number(value) : value);

export function CreateStudentForm({ data, student, onClose }) {
    const dispatch = useDispatch();
    const isEdit = Boolean(student);

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        const payload = {
            firstName: formData.get("firstName"),
            lastName: formData.get("lastName"),
            middleName: formData.get("middleName"),

            phone: formData.get("phone"),
            email: formData.get("email"),

            birthDate: formData.get("birthDate"),
            gender: formData.get("gender"),
            address: formData.get("address"),
            education: formData.get("education"),

            groupId: toId(formData.get("groupId")),
            courseId: toId(formData.get("courseId")),

            status: formData.get("status"),
            enrollmentDate: formData.get("enrollmentDate"),

            parent: {
                name: formData.get("parentName"),
                phone: formData.get("parentPhone"),
                relationship: formData.get("relationship"),
            },
        };

        try {
            setSubmitting(true);
            setError("");

            if (isEdit) {
                // statistics и grades не трогаем: PATCH обновляет только переданные поля
                await dispatch(editStudent({ id: student.id, student: payload })).unwrap();
            } else {
                await dispatch(addStudent({ ...payload, statistics: {} })).unwrap();
            }

            onClose?.();
        } catch (err) {
            setError(typeof err === "string" ? err : "Не удалось сохранить студента");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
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
                            required
                            defaultValue={student?.firstName ?? ""}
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
                            required
                            defaultValue={student?.lastName ?? ""}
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
                            defaultValue={student?.middleName ?? ""}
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
                            required
                            defaultValue={student?.phone ?? ""}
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
                            defaultValue={student?.email ?? ""}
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
                            defaultValue={student?.birthDate ?? ""}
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
                            defaultValue={student?.gender ?? ""}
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
                            defaultValue={student?.address ?? ""}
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
                            defaultValue={student?.education ?? ""}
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
                            key={`group-${data?.groups?.length ?? 0}`}
                            id="groupId"
                            name="groupId"
                            required
                            defaultValue={String(student?.groupId ?? "")}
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
                            key={`course-${data?.courses?.length ?? 0}`}
                            id="courseId"
                            name="courseId"
                            required
                            defaultValue={String(student?.courseId ?? "")}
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
                            defaultValue={student?.status ?? "active"}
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
                            defaultValue={student?.enrollmentDate ?? ""}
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
                            defaultValue={student?.parent?.name ?? ""}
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
                            defaultValue={student?.parent?.phone ?? ""}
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
                            defaultValue={student?.parent?.relationship ?? ""}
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

            {error && (
                <div className="rounded-md border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                    {error}
                </div>
            )}

            <div className="flex items-center justify-end gap-3 border-t border-gray-100 pt-6 dark:border-gray-800">

                <button
                    type="button"
                    onClick={onClose}
                    className="rounded-md border border-gray-200 px-5 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
                >
                    Отмена
                </button>

                <button
                    type="submit"
                    disabled={submitting}
                    className="rounded-md bg-blue-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {submitting ? "Сохранение..." : isEdit ? "Сохранить изменения" : "Создать студента"}
                </button>

            </div>

        </form>
    );
}