import { FaEdit } from "react-icons/fa";

export default function Button({ onClick, icon, title }) {
    return (
        <button onClick={onClick} type="button"
            className=" flex h-10 items-center justify-center gap-2 rounded-xl bg-[#007ac0] px-5 text-sm font-semibold text-white transition hover:bg-[#007ac0c2] " >
            {icon}
            {title}
        </button>
    )
}