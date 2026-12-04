// import axios from "axios";
// import { useEffect, useState } from "react";



// function App(){
//   const [students, setStudents] = useState([]);
//   const [page, setPage] = useState(1);


//   const totalPages = 5;
//   const limit=3;

//   useEffect(() => {
//     axios.get(`http://localhost:8001/familys?_page=${page}&_per_page=${limit}`)
//       .then(res => setStudents(res.data.data))
//       .catch(err => console.log(err));
//   }, [page]);

//   return(
//     <div>
//       <h1>STUDENT LIST</h1>

//       {students.map(student => (
//         <p key={student.id}>
//           {student.name} - {student.email}
//         </p>
//       ))}

//       <button onClick={() => setPage(page - 1)}
//         disabled={page === 1}>
//           Previous
//         </button>

//         <span>Page {page}</span>

//         <button onClick={() => setPage(page + 1)} disabled={page === totalPages}>
//           Next
//         </button>
//     </div>
//   );
// }

// export default App;

// import axios from "axios";
// import { useEffect, useState } from "react";

// function App(){
//   const [person, setPerson] = useState([]);
//   const [page, setPage] = useState(1);

//   const limit = 5
//   const totalPage = 3

//   useEffect(() => {
//     axios.get(`http://localhost:8001/familys?_page=${page}&_per_page=${limit}`)
//     .then(res => setPerson(res.data.data))
//     .catch(res => console.log(res));
//   },[page]);

//   return(
//     <div>
//       <h2>Personal Thngs</h2>

//       {person.map(persons => (
//         <p key={persons.id}>
//           {persons.name} - {persons.email}
//         </p>
//       ))}

//       <button onClick={() => setPage(page - 1)} disabled={page === 1}>
//         Previous
//       </button>

//       <span> Page {page} </span>

//       <button onClick={() => setPage(page + 1)} disabled={page === totalPage}>
//         Next
//       </button>
//     </div>
//   );
// }
// export default App;

// import axios from "axios";
// import { useEffect, useState } from "react";

// function App(){
//   const [persons, setPersons] = useState([]);
//   const [page, setPage] = useState(1);

//   const limit = 5;
//   const totalPage = 3;

//   useEffect(() => {
//     axios.get(`http://localhost:8001/familys?_page=${page}&_per_page=${limit}`)
//     .then(res => setPersons(res.data.data))
//     .catch(err => console.log(err));
//   },[page]);

//   return(
//     <div>
//       <h1>Persons Things</h1>
//       {persons.map(persons => (
//         <p key={persons.id}>
//           {persons.name} - {persons.email}
//         </p>
//       ))}

//       <button onClick={() => setPage(page-1)} disabled={page === 1}>
//         Previouse
//       </button>

//       <span> Page {page} </span>
//       <button onClick={() => setPage(page+1)} disabled={page===totalPage}>
//         Next
//       </button>
//     </div>
//   );
// }
// export default App;

import {useState, useEffect} from "react";

function App(){
  const [students, setStudents] = useState([]);
  const [page, setPage] = useState(1);

  const limit=3;
  const totalPages=5;

  useEffect(() => {
    fetch(`http://localhost:8001/familys?_page=${page}&_per_page=${limit}`)
    .then(res => res.json())
    .then(data => setStudents(data.data));
  },[page]);

  return(
    <div>
      <h1>STUDENT LIST</h1>

      {students.map(student => (
        <p key={student.id}>
          {student.name} - {student.email}

          
        </p>

      ))}

      <button onClick={() => setPage(page - 1)} disabled={page === 1}>
            Previous
          </button>

          <span> Page {page} </span>

          <button onClick={() => setPage(page + 1)} disabled={page === totalPages}>
            Next
          </button>
    </div>
  );
}
export default App;