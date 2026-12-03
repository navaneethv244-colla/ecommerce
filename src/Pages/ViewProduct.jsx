import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const ViewProduct = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)

  useEffect(() => {
    const getProduct = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`)
        const data = await res.json()
        console.log(data)
        setProduct(data)
      } catch (err) {
        console.log(err)
      }
    }

    getProduct()
  }, [id])

  if (!product) {
    return <div>Loading...</div>
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>{product.title}</h2>
      {product.images?.[0] && (
        <img src={product.images[0]} alt={product.title} width="250" />
      )}
      <p>{product.description}</p>
      <h4>${product.price}</h4>
    </div>
  )
}

export default ViewProduct
