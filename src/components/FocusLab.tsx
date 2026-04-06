import {useRef} from 'react'

export const FocusLab = () => {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFocus = () => {
        if(inputRef.current){
            inputRef.current.focus();
            inputRef.current.style.background = "#fef08a";
        }
    }

    return (
        <div className="p-6 m-4 border-2 border-orange-200 rounded-xl bg-orange-50">
            <h2 className="text-xl font-bold text-orange-800 mb-4">Ref Lab</h2>

            <div className="flex gap-2">
                <input type="text" placeholder='I will be focused' ref={inputRef}
                className="p-2 border rounded border-orange-300 outline-none"/>
            </div>

            <button
            onClick={handleFocus}
            className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition"
            >
                Focus Me
            </button>
        </div>
    )
}