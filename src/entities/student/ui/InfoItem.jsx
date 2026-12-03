
export default function InfoItem({ icon, label, value }) {

    return (
        <div className="flex gap-3">
            <div className=" flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-500 " >
                {icon}
            </div>
            <div className="min-w-0">
                <p className="text-xs text-gray-400">
                    {label}
                </p>
                <p className="mt-1 break-words text-sm font-medium text-gray-900">
                    {value}
                </p>
            </div>
        </div>
    );
}