import { Box, Grid, Paper, Typography, Card, CardActions, CardContent, CardMedia, Button } from '@mui/material';
// import logo from '../assets/sigiriya1.avif';
import logo from '../assets/sigiriya10.jpeg';
import historic from '../assets/historic2.webp';
import archaeological from '../assets/archaelogical.jpeg';
import beach from '../assets/beaches.avif';
import wildlife from '../assets/wildlife.jpg';
import mountain from '../assets/mountain.jpeg';
import waterfall from '../assets/waterfall.jpeg';
import river from '../assets/rivers.jpeg';
import train from '../assets/train.jpeg';
import annual from '../assets/annual_tour.jpeg';
import worldmap from '../assets/world_map2.jpeg';
import distancesImage from '../assets/distances2.jpeg';
import pack1 from '../assets/pack1.jpg';
import safari from '../assets/safari.jpeg';
// import logo from '../assets/sigiriya5.webp';

const Home = () => {
    const formatPrice = (amount) =>
        new Intl.NumberFormat('en-US',
            {
                style: 'currency',
                currency: 'USD',
            }
        ).format(amount);

    return (
        <>
            <Box sx={{ flexGrow: 1, p: 0 }}>
                <Grid container spacing={0.5}>
                    <Grid size={{ xs: 12, md: 12 }} >

                        {/* <Typography variant='h6'>section 1</Typography> */}
                        <Box sx={{ width: '100%', p: 0, minHeight: { xs: 'auto', md: 600 },}}>
                            <Box sx={{ position: 'relative', }}>
                                <img
                                    src={logo}
                                    alt="logo"
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        display: 'block',
                                        objectFit: 'cover',
                                        position: 'relative',
                                        // borderRadius: '10px'
                                    }}

                                />
                            </Box>
                            {/* <Box sx={{
                                position: 'absolute',
                                top: '15%',
                                left: { xs: '5%', md: '60%' },
                                // right: {xs: '5%', md: 'auto'}
                            }}>
                                <Typography variant='h2' sx={{ color: '#000', fontFamily: 'charcoal', }}>Sri Lanka</Typography>
                                <Typography variant='h1' sx={{ color: '#000', fontFamily: 'eurostyle', letterSpacing: { xs: '4px', md: '12px' } }}>One Island</Typography>
                                <Typography variant='h3' sx={{ color: '#000', fontFamily: 'Tahoma' }}>Thousand Journeys</Typography>
                            </Box> */}

                        </Box>

                    </Grid>
                    <Grid size={{ xs: 12, md: 12 }}>
                        <Typography sx={{ p: 1, }} variant='h6' color='success'>Explore By Category</Typography>
                    </Grid>

                    <Grid size={{ xs: 12, md: 12, }} >
                        <Box sx={{
                            display: 'flex',
                            flexDirection: { xs: 'column', md: 'row' },
                            gap: 1,
                            p: 1
                        }}>
                            {[
                                { id: 1, title: 'Historic Places', image: historic },
                                { id: 2, title: 'Archaeological Sites', image: archaeological },
                                { id: 3, title: 'Beaches', image: beach },
                                { id: 4, title: 'Wildlife', image: wildlife },
                                { id: 5, title: 'Mountains & Hiking', image: mountain },
                                { id: 6, title: 'Waterfalls', image: waterfall },
                                { id: 7, title: 'Rivers', image: river },
                                { id: 8, title: 'Scenic Train Journeys', image: train },

                            ].map((item) => (
                                <Box
                                    key={item.id}
                                    sx={{
                                        flex: { xs: 'none', md: 1 },
                                        maxWidth: { xs: '100%', md: 300 },
                                        minWidth: 0,
                                        height: 200,
                                        position: 'relative',
                                        borderRadius: '10px',
                                        overflow: 'hidden',
                                        transition: 'transform 0.3s ease',
                                        '&:hover': {
                                            transform: 'scale(1.03)'
                                        }
                                    }}
                                >
                                    <Box sx={{ height: '100%', position: 'relative' }}>
                                        <img
                                            src={item.image}
                                            alt={`${item.title} not loaded`}
                                            style={{
                                                width: '100%',
                                                height: '100%',
                                                display: 'block',
                                                objectFit: 'cover',
                                                // position: 'relative',
                                                // borderRadius: '5px'
                                            }}
                                        />
                                    </Box>
                                    <Box sx={{
                                        position: 'absolute',
                                        left: '0',
                                        bottom: '0',
                                        width: '100%',
                                        textAlign: 'center',
                                        zIndex: 1
                                    }}>
                                        <Typography sx={{
                                            bgcolor: 'rgba(0, 0, 0, 0.4)',
                                            backdropFilter: 'blur(2px)',
                                            color: '#fff',
                                            py: 0.5,
                                        }}
                                            variant='body1'
                                        >
                                            {item.title}
                                        </Typography>
                                    </Box>
                                </Box>
                            ))}
                        </Box>
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }} >
                        <Box sx={{
                            p: 1,
                            width: '100%',
                            // aspectRatio: { xs: '16 / auto', md: 'auto'},
                            height: { xs: 'auto', md: 250 },
                            // bgcolor: 'green',
                        }}>
                            <img
                                src={annual}
                                alt='not loaded'
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    display: 'block',
                                    objectFit: 'cover',
                                    borderRadius: '10px'
                                }}
                            />

                        </Box>
                        {/* <Paper sx={{ p: 1, bgcolor: 'grey' }}>
                            <Typography variant='h6'>section 3</Typography>
                        </Paper> */}
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box sx={{
                            p: 1,
                            width: '100%',
                            // height: 250,
                            height: { xs: 'auto', md: 250 },
                            // bgcolor: 'darkred',
                        }}>
                            <img
                                src={worldmap}
                                alt='map not loaded'
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    display: 'block',
                                    objectFit: 'cover',
                                    borderRadius: '10px'

                                }}
                            />
                        </Box>
                    </Grid>
                    <Grid size={{ xs: 12, md: 12 }}>
                        <Box sx={{
                            p: 1,
                            width: '100%',
                            height: { xs: 'auto', md: 400 },
                            // bgcolor: 'blue'
                        }}>
                            <img
                                src={distancesImage}
                                alt='ditances image not loaded'
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    display: 'block',
                                    objectFit: 'cover',
                                    borderRadius: '10px'
                                }}
                            />
                        </Box>

                    </Grid>
                    <Grid size={{ xs: 12, md: 12 }}>
                        <Typography sx={{ p: 1 }} variant='h6' color='success'>Featured Travel Packages</Typography>
                        <Box sx={{
                            display: 'flex',
                            flexDirection: { xs: 'column', md: 'row' },
                            flexWrap: 'wrap',
                            gap: 1,
                            p: 1
                        }}
                        >
                            {[
                                { id: 1, title: '5 Days Beach experience', img: pack1, price: 10.50, des: 'Sri Lanka offers a laid-back tropical beach experience along nearly 1,600 km of palm-fringed coastline, where warm Indian Ocean waters, golden and white sands, surf breaks, and lively fishing villages come together' },
                                { id: 2, title: '3 Days Safari', img: safari, price: 4.00, des: 'Sri Lanka typically consists of early-morning or late-afternoon 4x4 jeep drives through dry-zone scrubland, grasslands, wetlands, and reservoirs, giving you a strong chance to spot wild Sri Lankan elephants, leopards, sloth bears, crocodiles, and colorful birds.' },
                                { id: 3, title: '3 Days Safari', img: safari, price: 4.00, des: 'Sri Lanka typically consists of early-morning or late-afternoon 4x4 jeep drives through dry-zone scrubland, grasslands, wetlands, and reservoirs, giving you a strong chance to spot wild Sri Lankan elephants, leopards, sloth bears, crocodiles, and colorful birds.' },
                                { id: 4, title: '3 Days Safari', img: safari, price: 4.00, des: 'Sri Lanka typically consists of early-morning or late-afternoon 4x4 jeep drives through dry-zone scrubland, grasslands, wetlands, and reservoirs, giving you a strong chance to spot wild Sri Lankan elephants, leopards, sloth bears, crocodiles, and colorful birds.' },
                                { id: 5, title: '3 Days Safari', img: safari, price: 4.00, des: 'Sri Lanka typically consists of early-morning or late-afternoon 4x4 jeep drives through dry-zone scrubland, grasslands, wetlands, and reservoirs, giving you a strong chance to spot wild Sri Lankan elephants, leopards, sloth bears, crocodiles, and colorful birds.' },
                                { id: 6, title: '3 Days Safari', img: safari, price: 4.00, des: 'Sri Lanka typically consists of early-morning or late-afternoon 4x4 jeep drives through dry-zone scrubland, grasslands, wetlands, and reservoirs, giving you a strong chance to spot wild Sri Lankan elephants, leopards, sloth bears, crocodiles, and colorful birds.' },
                                // { id: 7, title: '3 Days Safari', img: safari, price: 4.00, des: 'Sri Lanka typically consists of early-morning or late-afternoon 4x4 jeep drives through dry-zone scrubland, grasslands, wetlands, and reservoirs, giving you a strong chance to spot wild Sri Lankan elephants, leopards, sloth bears, crocodiles, and colorful birds.' },
                                // { id: 8, title: '3 Days Safari', img: safari, price: 4.00, des: 'Sri Lanka typically consists of early-morning or late-afternoon 4x4 jeep drives through dry-zone scrubland, grasslands, wetlands, and reservoirs, giving you a strong chance to spot wild Sri Lankan elephants, leopards, sloth bears, crocodiles, and colorful birds.' },
                                // { id: 9, title: '3 Days Safari', img: safari, price: 4.00, des: 'Sri Lanka typically consists of early-morning or late-afternoon 4x4 jeep drives through dry-zone scrubland, grasslands, wetlands, and reservoirs, giving you a strong chance to spot wild Sri Lankan elephants, leopards, sloth bears, crocodiles, and colorful birds.' },

                            ].map((pack) => (
                                <Card key={pack.id}
                                    sx={{
                                        width: { xs: '100%', md: 345 },
                                        height: { xs: 'auto', md: 550 },
                                        minWidth: 0,
                                        flex: { xs: 'none', md: '0 1 345px' },
                                        transition: ' transform 0.3s ease',
                                        '&:hover': {
                                            transform: 'scale(1.01)'
                                        }
                                    }}
                                >
                                    <CardMedia
                                        component='img'
                                        alt='package details card'
                                        height={300}
                                        image={pack.img}
                                    />
                                    <CardContent>
                                        <Typography variant='h6' component='div'>{pack.title}</Typography>
                                        <Typography variant='body2' sx={{ color: 'text.secondary', height: 100, overflow: 'auto' }} >{pack.des}</Typography>
                                        <Typography
                                            color='info'
                                            sx={{
                                                fontSize: '1.1em',
                                                fontWeight: 400,
                                                // bgcolor: 'red'
                                            }}>From USD {formatPrice(pack.price)} per person</Typography>

                                    </CardContent>
                                    <CardActions>
                                        <Button color='primary' variant='contained' size='small' sx={{
                                            display: 'block',
                                            width: '100%',
                                            // p: 1
                                        }}>View Details</Button>
                                    </CardActions>
                                </Card>
                            ))}


                        </Box>
                    </Grid>
                    {/* <Grid size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'grey' }}>
                        <Paper sx={{ p: 1, bgcolor: 'grey' }}>
                            <Typography variant='h6'>section 5</Typography>
                        </Paper>
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'grey' }}>
                        <Paper sx={{ p: 1, bgcolor: 'grey' }}>
                            <Typography variant='h6'>section 6</Typography>
                        </Paper>
                    </Grid>
                    <Grid size={{ xs: 12, md: 12 }} sx={{ bgcolor: 'grey' }}>
                        <Paper sx={{ p: 1, bgcolor: 'grey' }}>
                            <Typography variant='h6'>section 7</Typography>
                        </Paper>
                    </Grid> */}



                </Grid>

            </Box>
        </>
    )
}

export default Home