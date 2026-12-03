
export default function ButtonIcon({ onClick, obj }) {
    
    return (
        <button
            type="button"
            onClick={onClick}
            className=" relative flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:bg-gray-50 hover:text-gray-900">
            {obj.icon}
            {obj.notification && <span className=" absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500"/>}
        </button>
    )
}