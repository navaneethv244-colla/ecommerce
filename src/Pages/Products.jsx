import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Products = () => {
  const [product, setProduct] = useState([])

  useEffect(() => {
    const getAllProducts = async () => {
      try {
        const res = await fetch('https://dummyjson.com/products')
        const data = await res.json()
        console.log(data)
        setProduct(data.products)
      } catch (err) {
        console.log(err)
      }
    }

    getAllProducts()
  }, [])

  return (
    <div>
      <div style={{
        display:'flex',flexWrap:'wrap'
      }}>
      {product.map((item) => (
        <Link to={`/view-product/${item.id}`}>
          <div key={item.id} style={{
          margin:'10px'
        }}>
          <h3>{item.title}</h3>
          <img src={item.images} alt="" width='100px'/>
        </div>
        </Link>
      ))}
    </div>
    </div>
  )
}

export default Products
