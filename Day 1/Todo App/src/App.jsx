import { useEffect, useState } from "react";

function App(){
  const [students, setStudents] = useState([]);
  const [name, setName] = useState('');
  const [study, setStudy] = useState(''); 
  const [edit, setEdit] = useState(null);
  
  useEffect(() => {
    fetch('http://localhost:8000/students')
    .then((res) => res.json())
    .then((data) => setStudents(data))
    .catch((err) => console.log(err))
  },[]);

  async function addStudent(e){
    e.preventDefault();

    if(name.trim() === '' || study.trim() === ''){
      alert('Please fill all field')
      return;
    }

    const newStudent = {
      name: name,
      study: study
    };

    try{
      const res = await fetch('http://localhost:8000/students' , {
        method: 'POST',
        headers: {
          'Content-Type' : 'application/json'
        },
        body: JSON.stringify(newStudent)
      });

      if(!res.ok){
        throw new Error('Failed to add student');
      }

      const data = await res.json();

      setStudents((prevStudents) => [...prevStudents,data]);
      setName('');
      setStudy('');
    }catch(err){
      console.log(err)
    }
  }

  function handleEdit(student){
    setEdit(student.id);
    setName(student.name);
    setStudy(student.study);
  }

  async function updateStudent(e){
    e.preventDefault();

    if(name === "" || study === ""){
      alert('Please fill all field');
      return;
    }

    const updateStudent = {
      name: name,
      study: study
    };

    try{
      const resl = await fetch(`http://localhost:8000/students/${edit}`,{
        method: 'PUT',
        headers: {
          'Content-Type' : 'application/json'
        },
        body: JSON.stringify(updateStudent)
      });

      if(!resl.ok){
        throw new Error('Failed to update student');
      }

      const datas = await resl.json();
      
      setStudents((prevStudents) => prevStudents.map((student) => student.id === edit ?  datas : student));
      setName('');
      setStudy('');
      setEdit(null)

    }catch(err){
      console.log(err);
    }
  }

  async function deleteStudent(id){
    try{
      const reslt= await fetch(`http://localhost:8000/students/${id}`, {
        method: 'DELETE'
      });

      if(!reslt.ok){
        throw new Error('Failed to delete student');
      }

      setStudents((prevStudents) => prevStudents.filter((students) => students.id !== id));
    }catch(err){
      console.log(err);
    }
  }
  return(
    <div>
      <h1>STUDENTS MANAGMENT</h1>

      <form onSubmit={edit ? updateStudent : addStudent}>
      <input 
        type="text"
        placeholder="Enter a name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input 
        type="text"
        placeholder="Enter a studies"
        value={study}
        onChange={(e) => setStudy(e.target.value)}
      />

      <button type="submit">{edit ? 'Update Student' : 'Add Student'}</button>  
      </form>


      <h2>Student List</h2>
      {students.map((student) => (
        <div key={student.id}>
          <p>{student.name} - {student.study}</p>
          <button onClick={() => handleEdit(student)}>Edit</button>
          <button onClick={() => deleteStudent(student.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
export default App;