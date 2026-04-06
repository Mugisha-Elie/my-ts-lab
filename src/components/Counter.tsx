import type { UserData } from "../types.ts/User"
import { useState } from "react"

export const Counter = () => {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(true);
    const [user, setUser] = useState<UserData | null>(null)

    const loginUser = () => {
        setUser({id:1, username:"Sano"});
    }

    return(
        <div
        className="p-6 m-4 border rounded-xl bg-slate-50 shadow-md"
        >
            <h2 className="text-xl font-mono mb-4">State Lab</h2>
            <div className="space-y-4">
                <div
                className="flex items-center gap-4"
                >
                    <button
                    onClick={() => setCount(count + 1)}
                    className="px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 transition"
                    >Count: {count}</button>

                    <button
                    onClick={() => setIsVisible(prev => !prev)}
                    className="px-4 py-2 border border-blue-600 text-blue-600 rounded"
                    >Toggle Visibility</button>


                </div>

                {isVisible && (
                    <div className="p-4 bg-white border rounded">
                        {user ? (
                            <p>Welcome <span className="font-bold">{user.username}</span></p>
                        ) : (
                            <button
                            onClick={loginUser}
                            className="text-sm text-gray-500 underline"
                            >Click to login</button>
                        )}
                    </div>
                )}
            </div>
        </div>
    )

}