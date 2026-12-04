import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import product1 from '../assets/product1.jpg'
import DeleteIcon from '@mui/icons-material/Delete';
import NumberSpinner from '../Components/NumberSpinner';


import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';


const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));

const Cart = () => {
  return (
    <div>
        <Box sx={{ width: '100%' }}>
      <Stack direction={'row'} sx={{justifyContent:'space-between',padding:'40px'}} spacing={2}>
        <Item>
           <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
        <TableHead>
          <TableRow>
            <TableCell>id</TableCell>
            <TableCell align="right">Title</TableCell>
            <TableCell align="right">Image</TableCell>
            <TableCell align="right">Quantity</TableCell>
            <TableCell align="right">Price</TableCell>
            <TableCell align="right">Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell>
                1
              </TableCell>
              <TableCell align="right">Product name</TableCell>
              <TableCell align="right">
                <img
                  src={product1}
                  alt="Product"
                  width={50}
                  height={50}
                  style={{ objectFit: 'cover', borderRadius: '6px' }}
                />
              </TableCell>
              <TableCell align="right">
                <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        justifyContent: 'center',
      }}
    >
      <NumberSpinner label="Number Spinner"  min={1} max={40} />
    </Box>
              </TableCell>
              <TableCell align="right">$10</TableCell>
              <TableCell align="right"><DeleteIcon/></TableCell>
            </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
        </Item>
        <Item sx={{padding:'50px',paddingX:'90px'}}>
          <Typography variant='h5'>
              Cart Summary
          </Typography>
           <Typography variant='h6'>
             Total:<span>$10</span>
          </Typography>
          <Button sx={{backgroundColor:'green',marginTop:'30px'}} variant="contained">Buy</Button>
          </Item>
      </Stack>
    </Box>
    </div>
  )
}

export default Cart
