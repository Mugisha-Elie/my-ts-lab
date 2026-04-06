// import { useState } from "react";
// // import { Counter } from "./components/Counter";
// // import InputLab from "./components/InputLab";
// // import { UserCard } from "./components/UserCard";
// // import ActionButton from "./components/ActionButton";
// // import { GlassCard } from "./components/GlassCard";
// // import { FocusLab } from "./components/FocusLab";



// export default function App(){
 
//   return (
    
//     // <Counter />
//     // <InputLab />
//     // <>
//     //  <ActionButton label="Add" variant="primary"/>
//     //   <ActionButton label="Reset" variant="danger"/>
//     // </>
//     // <GlassCard title="The Title">
//     //   <UserCard 
//     //   name="Mugisha" 
//     //   age={12} 
//     //   isPremium={true} 
//     //   status="away" 
//     //   bio="be the change that you wish to see"
//     //   skills={['gaming', 'football', 'typing']}
//     //   socials={{twitter: "My Twitter", github: "My Github"}}
//     //   />
//     // </GlassCard>

//     <FocusLab />
//   )
// }

import { useState } from "react";
import WordLimitLab from "./components/WordLimitLab";

export default function App(){
  return (
    <WordLimitLab />
  )
}