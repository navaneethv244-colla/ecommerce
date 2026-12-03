import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import banner from '../assets/banner.jpg'
import product1 from '../assets/product1.jpg'
import Stack from '@mui/material/Stack'
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import XIcon from '@mui/icons-material/X';
import TwitterIcon from '@mui/icons-material/Twitter';
import PinterestIcon from '@mui/icons-material/Pinterest';
import Button from '@mui/material/Button';


import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import CardActionArea from '@mui/material/CardActionArea';

const LandingPage = () => {
  return (
    <div>
      <section style={{
        backgroundImage: `url(${banner})`,
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        width: '100%',
        height: '100vh',
        overflow: 'hidden'
      }}>
        <Stack direction={'row'} sx={{
          justifyContent:'space-between'
        }}>
          <Box sx={{ mt: 30 }}>
          <Typography variant='h1' sx={{color:'white'}}>
            30% off
          </Typography>
          <Typography variant='h1' sx={{color:'white'}}>
            on online order
          </Typography>
        </Box>
        <Box sx={{display:'flex',gap:'5px',justifyContent:'center'}}>
         <InstagramIcon/>
         <FacebookIcon/>
         <XIcon/>
         <TwitterIcon/>
         <PinterestIcon/>
        </Box>
        </Stack>
      </section>
      <section style={{marginTop:'50px',display:'flex',justifyContent:'space-evenly',flexWrap:'wrap'}}>
         <Card sx={{ maxWidth: 345,marginTop:'10px' }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={product1}
          alt="green iguana"
        />
        <CardContent sx={{textAlign:'center'}}>
          <Typography gutterBottom variant="h5" component="div" sx={{textAlign:'center'}}>
            Name
          </Typography>
           <Typography gutterBottom variant="h5" component="div" sx={{textAlign:'center'}}>
           $Price
          </Typography>
          <Button sx={{backgroundColor:'pink'}} variant="contained">Buy</Button>
        </CardContent>
      </CardActionArea>
    </Card>
    <Card  sx={{ maxWidth: 345,marginTop:'10px' }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={product1}
          alt="green iguana"
        />
        <CardContent sx={{textAlign:'center'}}>
          <Typography gutterBottom variant="h5" component="div" sx={{textAlign:'center'}}>
            Name
          </Typography>
           <Typography gutterBottom variant="h5" component="div" sx={{textAlign:'center'}}>
           $Price
          </Typography>
          <Button sx={{backgroundColor:'pink'}} variant="contained">Buy</Button>
        </CardContent>
      </CardActionArea>
    </Card>
    <Card  sx={{ maxWidth: 345,marginTop:'10px' }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={product1}
          alt="green iguana"
        />
        <CardContent sx={{textAlign:'center'}}>
          <Typography gutterBottom variant="h5" component="div" sx={{textAlign:'center'}}>
            Name
          </Typography>
           <Typography gutterBottom variant="h5" component="div" sx={{textAlign:'center'}}>
           $Price
          </Typography>
          <Button sx={{backgroundColor:'pink'}} variant="contained">Buy</Button>
        </CardContent>
      </CardActionArea>
    </Card>
    <Card  sx={{ maxWidth: 345,marginTop:'10px' }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={product1}
          alt="green iguana"
        />
        <CardContent sx={{textAlign:'center'}}>
          <Typography gutterBottom variant="h5" component="div" sx={{textAlign:'center'}}>
            Name
          </Typography>
           <Typography gutterBottom variant="h5" component="div" sx={{textAlign:'center'}}>
           $Price
          </Typography>
          <Button sx={{backgroundColor:'pink'}} variant="contained">Buy</Button>
        </CardContent>
      </CardActionArea>
    </Card>
    <Card  sx={{ maxWidth: 345,marginTop:'10px' }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={product1}
          alt="green iguana"
        />
        <CardContent sx={{textAlign:'center'}}>
          <Typography gutterBottom variant="h5" component="div" sx={{textAlign:'center'}}>
            Name
          </Typography>
           <Typography gutterBottom variant="h5" component="div" sx={{textAlign:'center'}}>
           $Price
          </Typography>
          <Button sx={{backgroundColor:'pink'}} variant="contained">Buy</Button>
        </CardContent>
      </CardActionArea>
    </Card>
    <Card  sx={{ maxWidth: 345,marginTop:'10px' }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={product1}
          alt="green iguana"
        />
        <CardContent sx={{textAlign:'center'}}>
          <Typography gutterBottom variant="h5" component="div" sx={{textAlign:'center'}}>
            Name
          </Typography>
           <Typography gutterBottom variant="h5" component="div" sx={{textAlign:'center'}}>
           $Price
          </Typography>
          <Button sx={{backgroundColor:'pink'}} variant="contained">Buy</Button>
        </CardContent>
      </CardActionArea>
    </Card>
    <Card  sx={{ maxWidth: 345,marginTop:'10px' }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={product1}
          alt="green iguana"
        />
        <CardContent sx={{textAlign:'center'}}>
          <Typography gutterBottom variant="h5" component="div" sx={{textAlign:'center'}}>
            Name
          </Typography>
           <Typography gutterBottom variant="h5" component="div" sx={{textAlign:'center'}}>
           $Price
          </Typography>
          <Button sx={{backgroundColor:'pink'}} variant="contained">Buy</Button>
        </CardContent>
      </CardActionArea>
    </Card>
    <Card  sx={{ maxWidth: 345,marginTop:'10px' }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={product1}
          alt="green iguana"
        />
        <CardContent sx={{textAlign:'center'}}>
          <Typography gutterBottom variant="h5" component="div" sx={{textAlign:'center'}}>
            Name
          </Typography>
           <Typography gutterBottom variant="h5" component="div" sx={{textAlign:'center'}}>
           $Price
          </Typography>
          <Button sx={{backgroundColor:'pink'}} variant="contained">Buy</Button>
        </CardContent>
      </CardActionArea>
    </Card>
    <Card  sx={{ maxWidth: 345,marginTop:'10px' }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={product1}
          alt="green iguana"
        />
        <CardContent sx={{textAlign:'center'}}>
          <Typography gutterBottom variant="h5" component="div" sx={{textAlign:'center'}}>
            Name
          </Typography>
           <Typography gutterBottom variant="h5" component="div" sx={{textAlign:'center'}}>
           $Price
          </Typography>
          <Button sx={{backgroundColor:'pink'}} variant="contained">Buy</Button>
        </CardContent>
      </CardActionArea>
    </Card>
    <Card  sx={{ maxWidth: 345,marginTop:'10px' }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={product1}
          alt="green iguana"
        />
        <CardContent sx={{textAlign:'center'}}>
          <Typography gutterBottom variant="h5" component="div" sx={{textAlign:'center'}}>
            Name
          </Typography>
           <Typography gutterBottom variant="h5" component="div" sx={{textAlign:'center'}}>
           $Price
          </Typography>
          <Button sx={{backgroundColor:'pink'}} variant="contained">Buy</Button>
        </CardContent>
      </CardActionArea>
    </Card>
    <Card  sx={{ maxWidth: 345,marginTop:'10px' }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={product1}
          alt="green iguana"
        />
        <CardContent sx={{textAlign:'center'}}>
          <Typography gutterBottom variant="h5" component="div" sx={{textAlign:'center'}}>
            Name
          </Typography>
           <Typography gutterBottom variant="h5" component="div" sx={{textAlign:'center'}}>
           $Price
          </Typography>
          <Button sx={{backgroundColor:'pink'}} variant="contained">Buy</Button>
        </CardContent>
      </CardActionArea>
    </Card>
    <Card  sx={{ maxWidth: 345,marginTop:'10px' }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={product1}
          alt="green iguana"
        />
        <CardContent sx={{textAlign:'center'}}>
          <Typography gutterBottom variant="h5" component="div" sx={{textAlign:'center'}}>
            Name
          </Typography>
           <Typography gutterBottom variant="h5" component="div" sx={{textAlign:'center'}}>
           $Price
          </Typography>
          <Button sx={{backgroundColor:'pink'}} variant="contained">Buy</Button>
        </CardContent>
      </CardActionArea>
    </Card>
      </section>
    </div>
  )
}

export default LandingPage
