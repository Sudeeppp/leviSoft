import { useEffect, useState } from 'react'

// import './App.css'


function App() {



  const [data, setdata] = useState([])

  const [input, setInput] = useState("")


  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/users")
      .then(response => response.json())
      .then(data => setdata(data))
      .catch(error => console.log(error))
  }, [])


  //fordata serach
  const handelSearch = (event) => {
    // event.preventDefault();
    setInput(event.target.value)
  }

  const filterData = data.filter(item => {
    return (
      item.name.toLowerCase().includes(input.toLowerCase()) ||
      item.username.toLowerCase().includes(input.toLowerCase()) ||
      item.email.toLowerCase().includes(input.toLowerCase()) ||
      item.address.city.toLowerCase().includes(input.toLowerCase()) ||
      String(item.id).includes(input)
    )
  })

  return (
    <main className='main'>

      <h1>Users Name</h1>
      <table border={1} cellPadding={6} className="table table-striped w-50 text-center">
        <thead>
          <tr>
            <th>ID</th>
            <th>NAME</th>
            <th>USERNAME</th>
            <th>EMAIL</th>
            <th>CITY</th>
          </tr>
        </thead>
        <tbody>

          {
            filterData.map(item => {
              return (
                <tr key={item.id}>
                  <th>{item.id}</th>
                  <th>{item.name}</th>
                  <th>{item.username}</th>
                  <th>{item.email}</th>
                  <th>{item.address.city}</th>
                </tr>
              )
            })
          }
        </tbody>
      </table>


      <div className='form w-50'>
        <input
          type="text"
          placeholder='Serach user by id,name,username......'
          className='form-control input'
          onChange={handelSearch}
          value={input}
        />
      </div>


    </main>
  )


}

export default App
