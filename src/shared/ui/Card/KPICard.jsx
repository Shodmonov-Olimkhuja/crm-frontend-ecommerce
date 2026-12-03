import { useEffect, useState } from "react";

export default function KPICard({ obj }) {
    const [value, setValue] = useState(0);

    useEffect(() => {
        setValue(0);

        const interval = setInterval(() => {
            setValue((prev) => {
                if (prev >= obj.value) {
                    clearInterval(interval);
                    return obj.value;
                }

                return prev + 1;
            });
        }, 10);

        return () => clearInterval(interval);
    }, [obj.value]);

    return (
        <div
            className={`rounded-2xl border border-gray-200 p-5 shadow-sm ${obj.bgColor}`}
        >
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm">
                        {obj.title}
                    </p>

                    <p className="mt-2 text-2xl font-bold">
                        {value}
                        {obj.suffix}
                    </p>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100">
                    {obj.icon}
                </div>
            </div>
        </div>
    );
}