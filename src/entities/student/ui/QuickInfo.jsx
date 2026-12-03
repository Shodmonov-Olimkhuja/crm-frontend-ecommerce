
export default function QuickInfo({ title, value, className, danger = false }) {

    return (
        <div className="min-w-[110px] rounded-xl bg-gray-50 px-4 py-3" >
            <p className="text-xs text-gray-400"> {title} </p>
            <p className={` mt-1 text-sm font-semibold ${danger ? "text-red-600" : `${className}` }`}>
                {value}
            </p>
        </div>
    );
}