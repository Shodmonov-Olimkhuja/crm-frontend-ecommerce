
export default function ContactItem({ icon, title, value }) {

    return (
        <div className="flex items-start gap-3">
            <div className=" flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-600 " >
                {icon}
            </div>
            <div>
                <p className="text-xs text-gray-400">
                    {title}
                </p>
                <p className="mt-1 text-sm font-medium text-gray-900">
                    {value}
                </p>
            </div>
        </div>
    );
}