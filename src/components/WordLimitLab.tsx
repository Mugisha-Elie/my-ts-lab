import { useState } from "react";

export default function WordLimitLab(){
    const [text, setText] = useState("");
    const count = text.trim().split(/\s+/).filter(Boolean).length;
    
    function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>){
        setText(e.target.value);
    }

    return (
        <div
        className="flex flex-col justify-center items-center p-4 m-5"
        >
            <div className="w-[80%] flex flex-col justify-center items-center gap-3">
                <textarea name="text" id="text" placeholder="Type Here..."
                onChange={handleChange}
                value={text}
                className={`w-full h-[20%] border border-slate-400 rounded-lg p-5 focus:outline-0 ${count < 10 ? 'text-slate-700' : 'text-red-300'} text-lg`}
                ></textarea>

                {count < 10 ? (
                    <p
                    className="text-slate-500 italic"
                    >Minimum text allowed (10): You have typed {count} word(s)</p>
                ) : (
                    <p
                    className="text-red-500 italic"
                    >Minimum text allowed (10) reached</p>
                )}

                <button
                className={count < 10 ? 'px-5 py-2 bg-slate-800 text-white rounded-lg self-end' : 'px-5 py-2 bg-gray-200 text-gray-500 rounded-lg self-end opacity-60'}
                
                >Save</button>
                </div>

                
            </div>
    )
}