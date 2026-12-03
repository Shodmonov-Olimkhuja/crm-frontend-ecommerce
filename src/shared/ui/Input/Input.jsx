export default function Input({ label, placeholder, type = "text", required = false, value }) {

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
            <input
                type={type}
                value={value}
                placeholder={placeholder}
                className=" h-11 w-full rounded-xl border border-gray-200 bg-white px-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-[#007ac0] focus:ring-4 focus:ring-[#007ac0]/10"
            />
        </div>
    );
}