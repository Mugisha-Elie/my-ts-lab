import React, { useState } from "react";

export default function InputLab(){
    const [text, setText] = useState("");

    function handleInputChange(e: React.ChangeEvent<HTMLInputElement>){
        setText(e.target.value)
    }


    function handleButtonClick(e: React.MouseEvent<HTMLButtonElement>){
        console.log(`Button Clicked at coordinates: ${e.clientX}, ${e.clientY}`)
        alert(`You typed ${text}`);
    }

    function handleSelectChange(e: React.ChangeEvent<HTMLSelectElement>){
        console.log(e.target.value)
    }

    return (
        <div>
            <h2>Event Lab</h2>

            <div>
                <input type="text" 
                value={text}
                onChange={handleInputChange}
                placeholder="Type Something..."
                className="p-2 border rounded focus:ring-2 focus:ring-purple-400 outline-none"
                />

                <button
                onClick={handleButtonClick}
                className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition"
                >Show Result</button>
            </div>

            <p className="mt-4 text-sm text-purple-600 italic">Live Preview: {text}</p>

            <select name="categories" id="categories"
            onChange={handleSelectChange}
            >
                <option value="">Choose Category</option>
                <option value="business">Business</option>
                <option value="personal">Personal</option>
                <option value="school">School</option>
            </select>
        </div>
    )
}