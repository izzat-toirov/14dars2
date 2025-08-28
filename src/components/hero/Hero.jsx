import React, { useEffect, useState } from 'react'
import "./Hero.scss"
import axios from 'axios'

const Hero = () => {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(null)
    const [error, setError] = useState(null)

    useEffect(()=>{
        setLoading(true)
        axios
            .get("https://jsonbek.uz/api/posts?style=comedy")
            .then(res => setData(res.data)
            )
            .catch(err => setError(err))
            .finally(()=> setLoading(false))
    }, [])
    
  return (
    <div>
        {error && <div style={{color:"red"}}>{error?.message}</div>}
        {loading && <div>Loading...</div>}
        <div className="container">
        <div className="wrapper">
            {
            data?.map((item) => (
                <div key={item.id} className="card">
                    <h2>{item.title}</h2> 
                    <p>{item.body}</p>
                    <p><b>Muallif:</b> {item.author}</p>
                    <p><b>Sana:</b> {item.date}</p>
                    <p><b>Kategoriya:</b> {item.category}</p>
                    <p><b>Like:</b> {item.likes}</p>
                </div>
                ))
            }
            </div>
        </div>
        <hr />

    </div>
  )
}

export default Hero