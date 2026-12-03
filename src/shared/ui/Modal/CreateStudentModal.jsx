import {CreateStudentForm} from "../../../entities/student/ui/createStudentForm/createStudentForm";

export default function CreateStudentModal({ onClick, obj }) {
    if (!obj?.dialog) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[2px]">
            <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.15)]">

                {/* HEADER */}
                <div className="flex shrink-0 items-center justify-between border-b border-gray-200 px-6 py-3">

                    <div className="flex items-center gap-3">

                        {/* Icon */}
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

                        {/* Title */}
                        <div>
                            <h2 className="text-md font-semibold text-gray-900">
                                {obj.title || "Создать студента"}
                            </h2>

                            <p className="mt-0.5 text-xs text-gray-500">
                                {obj.subtitle || "Добавьте нового студента"}
                            </p>
                        </div>

                    </div>

                    {/* Close */}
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

                <div className="overflow-y-auto p-6">
                    <CreateStudentForm data={obj.data} student={obj.selectedStudent} onClose={onClick} />
                </div>

            </div>
        </div>
    );
}