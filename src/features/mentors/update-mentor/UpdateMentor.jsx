import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTeacher, editTeacher } from "../../../entities/teachers/model/teacherSlice";

export default function UpdateMentor({ mentor = null, onClose }) {

    const isEdit = Boolean(mentor);
    const dispatch = useDispatch();

    const [avatar, setAvatar] = useState(mentor?.avatar ?? "");
    const [name, setName] = useState(mentor?.name ?? "");
    const [surname, setSurname] = useState(mentor?.surname ?? "");
    const [phone, setPhone] = useState(mentor?.phone ?? "");
    const [email, setEmail] = useState(mentor?.email ?? "");
    const [specialization, setSpecialization] = useState(mentor?.specialization ?? "");
    const [experience, setExperience] = useState(mentor?.experience ?? "");
    const [city, setCity] = useState(mentor?.city ?? "");
    const [status, setStatus] = useState(mentor?.status ?? "active");

    const createMentor = async (e) => {
        e.preventDefault();

        const newMentor = {
            avatar,
            name,
            surname,
            phone,
            email,
            specialization,
            experience: Number(experience),
            city,
            status,
        };

        try {
            if (isEdit) {
                await dispatch(editTeacher({ id: mentor.id, teacher: newMentor })).unwrap();
            } else {
                await dispatch(addTeacher(newMentor)).unwrap();
            }

            onClose();
        } catch (error) {
            console.error("Ошибка сохранения ментора:", error);
        }
    };

    return (
        <form
            onSubmit={createMentor}
            className="flex flex-col gap-5"
        >
            {/* AVATAR */}
            <div className="flex flex-col gap-3">
                <label className="text-sm font-medium text-slate-700">
                    Аватарка
                </label>

                <div className="flex items-center gap-4">
                    {avatar ? (
                        <img
                            src={avatar}
                            alt="Аватар ментора"
                            className="h-20 w-20 rounded-full object-cover border border-slate-200"
                            onError={(e) => {
                                e.currentTarget.style.display = "none";
                            }}
                        />
                    ) : (
                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-sm text-slate-400">
                            Фото
                        </div>
                    )}

                    <input
                        type="url"
                        value={avatar}
                        onChange={(e) => setAvatar(e.target.value)}
                        placeholder="https://example.com/avatar.jpg"
                        className="h-11 flex-1 rounded-xl border border-slate-200 px-4 text-sm outline-none transition focus:border-[#007ac0]"
                    />
                </div>
            </div>

            {/* NAME */}
            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-700">
                    Имя
                </label>

                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Введите имя"
                    required
                    className="h-11 rounded-xl border border-slate-200 px-4 text-sm outline-none transition focus:border-[#007ac0]"
                />
            </div>

            {/* SURNAME */}
            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-700">
                    Фамилия
                </label>

                <input
                    type="text"
                    value={surname}
                    onChange={(e) => setSurname(e.target.value)}
                    placeholder="Введите фамилию"
                    required
                    className="h-11 rounded-xl border border-slate-200 px-4 text-sm outline-none transition focus:border-[#007ac0]"
                />
            </div>

            {/* PHONE */}
            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-700">
                    Телефон
                </label>

                <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+992 900000000"
                    required
                    className="h-11 rounded-xl border border-slate-200 px-4 text-sm outline-none transition focus:border-[#007ac0]"
                />
            </div>

            {/* EMAIL */}
            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-700">
                    Email
                </label>

                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="mentor@gmail.com"
                    className="h-11 rounded-xl border border-slate-200 px-4 text-sm outline-none transition focus:border-[#007ac0]"
                />
            </div>

            {/* SPECIALIZATION */}
            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-700">
                    Специализация
                </label>

                <select
                    value={specialization}
                    onChange={(e) => setSpecialization(e.target.value)}
                    required
                    className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none transition focus:border-[#007ac0]"
                >
                    <option value="">
                        Выберите специализацию
                    </option>

                    <option value="frontend">
                        Frontend
                    </option>

                    <option value="backend">
                        Backend
                    </option>

                    <option value="fullstack">
                        Fullstack
                    </option>

                    <option value="mobile">
                        Mobile
                    </option>

                    <option value="design">
                        UI/UX Design
                    </option>

                    <option value="ai">
                        AI
                    </option>
                </select>
            </div>

            {/* EXPERIENCE */}
            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-700">
                    Опыт работы
                </label>

                <input
                    type="number"
                    min="0"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="Например: 3"
                    required
                    className="h-11 rounded-xl border border-slate-200 px-4 text-sm outline-none transition focus:border-[#007ac0]"
                />
            </div>

            {/* CITY */}
            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-700">
                    Город
                </label>

                <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                    className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none transition focus:border-[#007ac0]"
                >
                    <option value="">
                        Выберите город
                    </option>

                    <option value="Dushanbe">
                        Душанбе
                    </option>

                    <option value="Khujand">
                        Худжанд
                    </option>
                </select>
            </div>

            {/* STATUS */}
            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-700">
                    Статус
                </label>

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none transition focus:border-[#007ac0]"
                >
                    <option value="active">
                        Активен
                    </option>

                    <option value="inactive">
                        Неактивен
                    </option>
                </select>
            </div>

            {/* BUTTONS */}
            <div className="mt-2 flex justify-end gap-3">
                <button
                    type="button"
                    onClick={onClose}
                    className="h-11 rounded-xl border border-slate-200 px-5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                    Отмена
                </button>

                <button
                    type="submit"
                    className="h-11 rounded-xl bg-[#007ac0] px-5 text-sm font-semibold text-white transition hover:bg-[#007ac0c2]"
                >
                    {isEdit ? "Сохранить изменения" : "Добавить ментора"}
                </button>
            </div>
        </form>
    );
}

