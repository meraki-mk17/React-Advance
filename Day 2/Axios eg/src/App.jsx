import axios from "axios";
import { useEffect, useState } from "react";

function App(){
  const [student, setStudent] = useState([]);
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [edit, setEdit] = useState(null)

  useEffect(() => {
    axios.get('http://localhost:8000/students')
    .then(res => setStudent(res.data))
    .catch(err => console.log(err))
  },[]);

  async function addStudent(e){
    e.preventDefault();

    const newStudent = {
      name,
      address
    };

    try{
      const res = await axios.post(
        'http://localhost:8000/students',
        newStudent
      );

      setStudent(prev => [...prev, res.data]);

      setName('');
      setAddress('');
    }catch(err) {
      console.log(err);
    }
  }

  async function updateStudent(e){
    e.preventDefault();

    const updatedStudent = {
      name,
      address
    }
    try{
      const resl = await axios.put(
        `http://localhost:8000/students/${edit}`,
        updatedStudent
      );

      setStudent(prev => prev.map (student => student.id === edit ? resl.data : student));
      setName('');
      setAddress('');
      setEdit(null)
    }catch(err){
      console.log(err);
    } 
  }
  
  function handleEdit(students){
      setEdit(students.id);
      setName(students.name);
      setAddress(students.address);
    }

    async function deletePerson(id){
      try{
        await axios.delete(
          `http://localhost:8000/students/${id}`
        );
        setStudent(prev => prev.filter(students => students.id !== id));
      }catch(err){
        console.log(err);
      }
    }
  return(
    <div>
      <h1>STUDENT LIST</h1>

      <form onSubmit={edit ? updateStudent:addStudent}>
        <input 
          type="text"
          placeholder="Enter a name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input 
          type="text"
          placeholder="Enter a address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <button type="submit">{edit ? "Update Person" : "Add Person"}</button>    
      </form>

      {student.map((students) => (
        <div key={students.id}>
          <p>{students.name} - {students.address}</p>
          <button onClick={() => handleEdit(students)}>Edit</button>
          <button onClick={() => deletePerson(students.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
export default App;