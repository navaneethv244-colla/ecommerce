import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useParams } from 'react-router-dom'
import { addtoWhishList } from '../Redux/Slices/whishlistSlice'

const ViewProduct = () => {
  const dispatch = useDispatch()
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
       <Card sx={{ maxWidth: 300 }}>
      <CardMedia
        component="img"
        height="194"
        image={product.images[0]}
        alt={product.title}
        width='250'
      />
      <CardContent>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
         {product.description}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
         {product.price}
        </Typography>
        <Stack direction='row' spacing={'15px'} sx={{marginTop:'10px'}}>
           <Button variant="contained">Buy</Button>
          <Button onClick={()=>dispatch(addtoWhishList(product))} variant="contained">WhishList</Button>
        </Stack>
      </CardContent>
    </Card>
    </div>
    
  )
}

export default ViewProduct
