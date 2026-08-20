import { useEffect, useState } from 'react'
import './App.css'
import axios from "axios"

function App() {
  const [data, setData] = useState([])

  useEffect(() => {
    axios.get('/api/data') //ip white list
    .then((response) =>{
      setData(response.data)
    })
    .catch((error) => {
      console.log(error)
    })
  })


  return (
    <>
     <h1>Hello world this is a full start appliction</h1>
     <p>Data : {data.length}</p>

     <table className="w-full border border-black border-collapse">
  <thead>
    <tr>
      <th className="border border-white p-2">ID</th>
      <th className="border border-white p-2">Name</th>
      <th className="border border-white p-2">Age</th>
      <th className="border border-white p-2">Phone</th>
    </tr>
  </thead>

  <tbody>
    {data.map((item) => (
      <tr key={item.id}>
        <td className="border border-white p-2">{item.id}</td>
        <td className="border border-white p-2">{item.name}</td>
        <td className="border border-white p-2">{item.age}</td>
        <td className="border border-white p-2">{item.phoneno}</td>
      </tr>
    ))}
  </tbody>
</table>
    </>
  )
}

export default App
