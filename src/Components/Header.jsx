import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import AdbIcon from '@mui/icons-material/Adb';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <>
      <AppBar position="static" sx={{bgcolor:'black',borderRadius:'10px'}}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Typography
            variant="h6"
            noWrap
            component="a"
            href="#app-bar-with-responsive-menu"
            sx={{
              mr: 4,
              fontFamily: 'monospace',
              fontSize:'40px',
              fontWeight: 700,
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            ShopNow
          </Typography>

        
          
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
           <Link to={'/'} style={{
            textDecoration:'none'
           }}>
                 <Button sx={{ my: 2, color: 'white', display: 'block' }}>
              Home
            </Button>
           </Link>
           <Link to={'/products'} style={{
            textDecoration:'none'
           }}>
            <Button sx={{ my: 2, color: 'white', display: 'block' }}>
             View all products
            </Button>
           </Link>
          </Box>
          <Box sx={{ flexGrow:0,display:'flex' }}>
           <Link to={'/whishlist'} style={{
            textDecoration:'none'
           }}>
                <Button sx={{ my: 2, color: 'white', display: 'block' }}>
              WhishList
            </Button>
           </Link>
            <Link to={'/cart'} style={{
              textDecoration:'none'
            }}>
               <Button sx={{ my: 2, color: 'white', display: 'block' }}>
              Cart
            </Button>
            </Link>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
    </>
  )
}

export default Header
