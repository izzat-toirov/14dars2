import axios from 'axios'
import React, { useEffect, useState } from 'react'
import "./Products.scss"

const Products = () => {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(null)
    const [error, setError] = useState(null)

    useEffect(()=>{
        setLoading(true)
        axios
            .get("https://jsonbek.uz/api/products?style=comedy")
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
        <img src={item.image} alt={item.title} />
        <h2>{item.title}</h2>
        <p><b>Narxi:</b> {item.price} so'm</p>
        <p><b>Ta'rif:</b> {item.description}</p>
        <p><b>Baho:</b> ⭐ {item.rate}/10</p>
        <p><b>Hudud:</b> {item.origin}</p>
        <p><b>Mavjud:</b> {item.available ? "Ha" : "Yo'q"}</p>
      </div>
                ))
            }
            </div>
        </div>
            <hr />
    </div>
  )
}

export default Products