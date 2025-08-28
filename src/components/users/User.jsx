import React, { useEffect, useState } from 'react'

import "./Users.scss"
import axios from 'axios'

const User = () => {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(null)
    const [error, setError] = useState(null)

    useEffect(()=>{
        setLoading(true)
        axios
            .get("https://jsonbek.uz/api/users?style=comedy")
            .then(res => setData(res.data)
            
            )
            .catch(err => setError(err))
            .finally(()=> setLoading(false))
    }, [])
    
  return (
    <div>
  {error && <div style={{ color: "red" }}>{error?.message}</div>}
  {loading && <div>Loading...</div>}
  <div className="container">
    <div className="wrapper">
      {data?.map((item) => (
        <div key={item.id} className="card">
          <h2>{item.name}</h2>
          <p><b>Username:</b> @{item.username}</p>
          <p><b>Email:</b> {item.email}</p>
          <p><b>Telefon:</b> {item.phone}</p>
          <p><b>Kasb:</b> {item.profession}</p>
          <p><b>Shahar:</b> {item.city}</p>
          <p><b>Bio:</b> {item.bio}</p>
          <p><b>Hobbilar:</b> {item.hobbies?.join(", ")}</p>
        </div>
      ))}
    </div>
  </div>
</div>

  )
}

export default User