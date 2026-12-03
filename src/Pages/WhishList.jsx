import React from 'react'
import { styled } from '@mui/material/styles';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShareIcon from '@mui/icons-material/Share';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import product1 from '../assets/product1.jpg'
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

const WhishList = () => {

 
  return (
    <div style={{
      display:'flex',
      flexWrap:'wrap',
      overflow:'none',
      justifyContent:'space-evenly',
      gap:'10px',
      paddingTop:'10px'
    }}>
      <Card sx={{ maxWidth: 300 }}>
      <CardMedia
        component="img"
        height="194"
        image={product1}
        alt="Paella dish"
      />
      <CardContent>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          This impressive paella is a perfect party dish and a fun meal to cook
        </Typography>
        <Stack direction='row' spacing={'15px'} sx={{marginTop:'10px'}}>
           <Button variant="contained">Remove</Button>
          <Button variant="contained">Add to cart</Button>
        </Stack>
      </CardContent>
    </Card>
     <Card sx={{ maxWidth: 300 }}>
      <CardMedia
        component="img"
        height="194"
        image={product1}
        alt="Paella dish"
      />
      <CardContent>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          This impressive paella is a perfect party dish and a fun meal to cook
        </Typography>
        <Stack direction='row' spacing={'15px'} sx={{marginTop:'10px'}}>
           <Button variant="contained">Remove</Button>
          <Button variant="contained">Add to cart</Button>
        </Stack>
      </CardContent>
    </Card>
     <Card sx={{ maxWidth: 300 }}>
      <CardMedia
        component="img"
        height="194"
        image={product1}
        alt="Paella dish"
      />
      <CardContent>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          This impressive paella is a perfect party dish and a fun meal to cook
        </Typography>
        <Stack direction='row' spacing={'15px'} sx={{marginTop:'10px'}}>
           <Button variant="contained">Remove</Button>
          <Button variant="contained">Add to cart</Button>
        </Stack>
      </CardContent>
    </Card>
     <Card sx={{ maxWidth: 300 }}>
      <CardMedia
        component="img"
        height="194"
        image={product1}
        alt="Paella dish"
      />
      <CardContent>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          This impressive paella is a perfect party dish and a fun meal to cook
        </Typography>
        <Stack direction='row' spacing={'15px'} sx={{marginTop:'10px'}}>
           <Button variant="contained">Remove</Button>
          <Button variant="contained">Add to cart</Button>
        </Stack>
      </CardContent>
    </Card>
     <Card sx={{ maxWidth: 300 }}>
      <CardMedia
        component="img"
        height="194"
        image={product1}
        alt="Paella dish"
      />
      <CardContent>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          This impressive paella is a perfect party dish and a fun meal to cook
        </Typography>
        <Stack direction='row' spacing={'15px'} sx={{marginTop:'10px'}}>
           <Button variant="contained">Remove</Button>
          <Button variant="contained">Add to cart</Button>
        </Stack>
      </CardContent>
    </Card>
     <Card sx={{ maxWidth: 300 }}>
      <CardMedia
        component="img"
        height="194"
        image={product1}
        alt="Paella dish"
      />
      <CardContent>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          This impressive paella is a perfect party dish and a fun meal to cook
        </Typography>
        <Stack direction='row' spacing={'15px'} sx={{marginTop:'10px'}}>
           <Button variant="contained">Remove</Button>
          <Button variant="contained">Add to cart</Button>
        </Stack>
      </CardContent>
    </Card>
     <Card sx={{ maxWidth: 300 }}>
      <CardMedia
        component="img"
        height="194"
        image={product1}
        alt="Paella dish"
      />
      <CardContent>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          This impressive paella is a perfect party dish and a fun meal to cook
        </Typography>
        <Stack direction='row' spacing={'15px'} sx={{marginTop:'10px'}}>
           <Button variant="contained">Remove</Button>
          <Button variant="contained">Add to cart</Button>
        </Stack>
      </CardContent>
    </Card>
     <Card sx={{ maxWidth: 300 }}>
      <CardMedia
        component="img"
        height="194"
        image={product1}
        alt="Paella dish"
      />
      <CardContent>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          This impressive paella is a perfect party dish and a fun meal to cook
        </Typography>
        <Stack direction='row' spacing={'15px'} sx={{marginTop:'10px'}}>
           <Button variant="contained">Remove</Button>
          <Button variant="contained">Add to cart</Button>
        </Stack>
      </CardContent>
    </Card>
    
    </div>
  )
}

export default WhishList
