import type { ActionButtonProps } from "../types.ts/User";

export default function ActionButton({label, variant, onClick}: ActionButtonProps){
    const styles = {
        primary: "bg-blue-500 hover:bg-blue-600 text-white",
        secondary: "bg-gray-200 hover:bg-gray-300 text-gray-800",
        danger: "bg-red-500 hover:bg-red-600 text-white",
    };

    return (
        <button
        onClick={onClick}
        className={`px-4 py-2 rounded font-medium transition-colors ${styles[variant]}`}
        >
            {label}
        </button>
    )
}