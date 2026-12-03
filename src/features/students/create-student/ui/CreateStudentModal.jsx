import Input from "../Input/Input";

export default function CreateStudentModal({ onClick, obj }) {
    

    return (
        <>
            {
                obj.dialog && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[2px]">
                        <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
                            {/* ================= HEADER ================= */}
                            <div className="flex shrink-0 items-center justify-between border-b border-gray-200 px-6 py-2">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#007ac0]/10">
                                        <svg
                                            className="h-5 w-5 text-[#007ac0]"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.8"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M15 19a4 4 0 0 0-8 0M11 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm7-2v6m3-3h-6"
                                            />
                                        </svg>
                                    </div>

                                    <div>
                                        <h2 className="text-md font-semibold text-gray-900">
                                            {obj.title}
                                        </h2>

                                        <p className="mt-0.5 text-xs text-gray-500">
                                            {obj.subtitle}
                                        </p>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={onClick}
                                    className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                                >
                                    <svg
                                        className="h-5 w-5"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M6 6l12 12M18 6L6 18"
                                        />
                                    </svg>
                                </button>

                            </div>


                            <div className="overflow-y-auto">
                                <div className="px-6 py-6">
                                    {/* ================= PERSONAL INFO ================= */}
                                    <div>
                                        <div className="mb-5">
                                            <h3 className="text-sm font-semibold text-gray-900">
                                                Личная информация
                                            </h3>
                                            <p className="mt-1 text-xs text-gray-500">
                                                Основные данные студента
                                            </p>
                                        </div>


                                        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[150px_1fr]">
                                            {/* Avatar */}
                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                                    Фотография
                                                </label>
                                                <div className="flex h-[128px] w-[128px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-gray-50 transition hover:border-[#007ac0] hover:bg-[#007ac0]/5">
                                                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-gray-400 shadow-sm">
                                                        <svg
                                                            className="h-5 w-5"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="1.7"
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                d="M4 16l4-4a2 2 0 0 1 3 0l3 3m0 0 1.5-1.5a2 2 0 0 1 3 0L20 15M14 8h.01M5 20h14a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1Z"
                                                            />
                                                        </svg>
                                                    </div>

                                                    <span className="text-xs font-medium text-gray-500">
                                                        Добавить фото
                                                    </span>

                                                </div>

                                                <p className="mt-2 text-[11px] text-gray-400">
                                                    JPG, PNG до 5 MB
                                                </p>

                                            </div>


                                            {/* Personal fields */}
                                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                                                <Input
                                                    label="Имя"
                                                    required
                                                    placeholder="Али"
                                                    value = {obj?.selectedStudent?.firstName || ""}
                                                />

                                                <Input
                                                    label="Фамилия"
                                                    required
                                                    placeholder="Каримов"
                                                />

                                                <Input
                                                    label="Отчество"
                                                    placeholder="Рустамович"
                                                />

                                                <Input
                                                    label="Дата рождения"
                                                    type="date"
                                                />

                                                <Select
                                                    label="Пол"
                                                    options={[
                                                        "Выберите пол",
                                                        "Мужской",
                                                        "Женский",
                                                    ]}
                                                />

                                                <Input
                                                    label="Образование"
                                                    placeholder="11 класс"
                                                />

                                            </div>

                                        </div>

                                    </div>


                                    {/* Divider */}
                                    <div className="my-7 border-t border-gray-100" />


                                    {/* ================= CONTACTS ================= */}
                                    <div>

                                        <div className="mb-5">
                                            <h3 className="text-sm font-semibold text-gray-900">
                                                Контактная информация
                                            </h3>

                                            <p className="mt-1 text-xs text-gray-500">
                                                Как связаться со студентом
                                            </p>
                                        </div>


                                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                                            <Input
                                                label="Номер телефона"
                                                required
                                                type="tel"
                                                placeholder="+992 90 000 00 00"
                                            />

                                            <Input
                                                label="Email"
                                                type="email"
                                                placeholder="student@example.com"
                                            />

                                            <div className="md:col-span-2">
                                                <Input
                                                    label="Адрес проживания"
                                                    placeholder="г. Душанбе, ул. Рудаки 10"
                                                />
                                            </div>

                                        </div>

                                    </div>


                                    {/* Divider */}
                                    <div className="my-7 border-t border-gray-100" />


                                    {/* ================= EDUCATION ================= */}
                                    <div>

                                        <div className="mb-5">
                                            <h3 className="text-sm font-semibold text-gray-900">
                                                Обучение
                                            </h3>

                                            <p className="mt-1 text-xs text-gray-500">
                                                Группа, курс и статус студента
                                            </p>
                                        </div>


                                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                                            <Select
                                                label="Группа"
                                                required
                                                options={[
                                                    "Выберите группу",
                                                    "Frontend-01",
                                                    "React-01",
                                                    "JavaScript-01",
                                                ]}
                                            />

                                            <Select
                                                label="Курс"
                                                required
                                                options={[
                                                    "Выберите курс",
                                                    "Frontend Development",
                                                    "React Development",
                                                    "JavaScript",
                                                ]}
                                            />

                                            <Input
                                                label="Дата зачисления"
                                                type="date"
                                            />

                                            <Select
                                                label="Статус"
                                                options={[
                                                    "Активный",
                                                    "Неактивный",
                                                    "Выпустился",
                                                    "Отчислен",
                                                ]}
                                            />

                                        </div>

                                    </div>


                                    {/* Divider */}
                                    <div className="my-7 border-t border-gray-100" />


                                    {/* ================= PARENT ================= */}
                                    <div>

                                        <div className="mb-5 flex items-center justify-between">

                                            <div>
                                                <h3 className="text-sm font-semibold text-gray-900">
                                                    Контактное лицо
                                                </h3>

                                                <p className="mt-1 text-xs text-gray-500">
                                                    Родитель или законный представитель
                                                </p>
                                            </div>

                                            <span className="rounded-lg bg-gray-100 px-2.5 py-1 text-[11px] font-medium text-gray-500">
                                                Необязательно
                                            </span>

                                        </div>


                                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

                                            <Input
                                                label="Имя"
                                                placeholder="Рустам Каримов"
                                            />

                                            <Input
                                                label="Телефон"
                                                type="tel"
                                                placeholder="+992 90 000 00 00"
                                            />

                                            <Select
                                                label="Степень родства"
                                                options={[
                                                    "Отец",
                                                    "Мать",
                                                    "Опекун",
                                                    "Другое",
                                                ]}
                                            />

                                        </div>

                                    </div>

                                </div>

                            </div>


                        </div>
                    </div>
                )
            }
        </>
    );
}



function Select({
    label,
    options = [],
    required = false,
}) {
    return (
        <div>

            <label className="mb-1.5 block text-xs font-semibold text-gray-700">

                {label}

                {required && (
                    <span className="ml-1 text-red-500">
                        *
                    </span>
                )}

            </label>

            <div className="relative">

                <select
                    className="
                        h-11
                        w-full
                        appearance-none
                        rounded-xl
                        border
                        border-gray-200
                        bg-white
                        px-3.5
                        pr-10
                        text-sm
                        text-gray-700
                        outline-none
                        transition
                        hover:border-gray-300
                        focus:border-[#007ac0]
                        focus:ring-4
                        focus:ring-[#007ac0]/10
                    "
                >
                    {options.map((option, index) => (
                        <option key={index}>
                            {option}
                        </option>
                    ))}
                </select>

                <svg
                    className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m6 9 6 6 6-6"
                    />
                </svg>

            </div>

        </div>
    );
}