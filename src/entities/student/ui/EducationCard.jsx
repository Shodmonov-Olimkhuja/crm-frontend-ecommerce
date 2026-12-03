
export default function EducationCard({ icon, title, value, className }) {

    return (
        <div
            className=" rounded-xl border border-gray-100 bg-gray-50 p-4" >
            <div className=" flex h-9 w-9 items-center justify-center rounded-lg bg-white text-gray-600 shadow-sm " >
                {icon}
            </div>
            <p className="mt-4 text-xs text-gray-400">
                {title}
            </p>
            <p className={`mt-1 text-sm font-semibold ${className}`}>
                {value}
            </p>
        </div>
    );
}