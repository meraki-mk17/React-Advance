// import { createContext } from "react";
// import Parent from "./Components/Parent";

// export const UserContext = createContext();

// function App(){

//   const username = "Qas"
//   return(
//     <div>
//       <UserContext.Provider value={username}>
//         <Parent/>
//       </UserContext.Provider>
//     </div>
//   );
// }
// export default App;

// import {createContext, useContext} from "react";

// const UserContext = createContext();

// function App(){
//   return(
//     <UserContext.Provider value={"Neo"}>
//       <Profile/>
//     </UserContext.Provider>
//   );
// }

// function Profile(){
//   const user = useContext(UserContext);
//   return(
//     <div>
//       <h1>Hello {user}</h1>
//   <p>Welcome to the profile page</p>
//     </div>
//   )
 
// }
// export default App;

import useCounter from "./useCounter";

function App() {
  const { count, increase } = useCounter();

  return (
    <>
      <h1>{count}</h1>
      <button onClick={increase}>Add</button>
    </>
  );
}
export default App;