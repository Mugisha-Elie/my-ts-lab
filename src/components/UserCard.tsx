import type { UserCardProps } from "../types.ts/User";

export const UserCard = ({
    name, 
    age, 
    // isPremium, 
    // bio, 
    // status,
    skills,
    socials

    }: UserCardProps) => {
    return (
        <div
        className={`p-6 m-4 border rounded-xl shadow-lg bg-white border-t-8 border-blue-500`}
        >

            <h2 className="text-2xl font-bold text-gray-800">{name} ({age})</h2>

            <div
            className="flex gap-2 my-3"
            >
                {skills.map(skill => (
                    <span key={skill} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">{skill}</span>
                ))}
            </div>

            <div
            className="text-sm text-gray-500 mt-4"
            >
                <p>Twitter: {socials.twitter}</p>
                <p>Github: {socials.github}</p>
            </div>

            {/* <span className="text-sx font-mono uppercase tracking-widest opacity-50">{status}</span> */}
            

            {/* <p className="text-gray-600">{age}</p>

            {bio && <p className="mt-2 text-sm italic text-gray-500">"{bio}"</p>}
            {isPremium && (
                <span
                className="inline-block mt-2 text-xs bg-yellow-400 px-2 py-1 rounded-full"
                >Premium Member</span>
            )} */}
        </div>
    )
}