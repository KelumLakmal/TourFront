import React from 'react';
import { Box, Grid, Paper, Typography } from '@mui/material';
import logo from '../assets/sigiriya1.avif';
import historic from '../assets/historic2.webp';
import archaeological from '../assets/archaelogical.jpeg';
import beach from '../assets/beaches.avif';
import wildlife from '../assets/wildlife.jpg';
import mountain from '../assets/mountain.jpeg';
import waterfall from '../assets/waterfall.jpeg';
import river from '../assets/rivers.jpeg';
import train from '../assets/train.jpeg'
// import logo from '../assets/sigiriya5.webp';

const Home = () => {
    return (
        <>
            <Box sx={{ flexGrow: 1, }}>
                <Grid container spacing={0.5}>
                    <Grid size={{ xs: 12, md: 12 }} >

                        {/* <Typography variant='h6'>section 1</Typography> */}
                        <Box sx={{ position: 'relative', width: '100%' }}>
                            <Box sx={{ height: 600 }}>
                                <img
                                    src={logo}
                                    alt="logo"
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        display: 'block',
                                        objectFit: 'cover',
                                        position: 'relative'
                                        // borderRadius: '10px'
                                    }}

                                />
                            </Box>
                            <Box sx={{
                                position: 'absolute',
                                top: '15%',
                                left: { xs: '5%', md: '60%' },
                                // right: {xs: '5%', md: 'auto'}
                            }}>
                                <Typography variant='h2' sx={{ color: '#fff', fontFamily: 'charcoal', }}>Sri Lanka</Typography>
                                <Typography variant='h1' sx={{ color: '#fff', fontFamily: 'eurostyle', letterSpacing: { xs: '4px', md: '12px' } }}>One Island</Typography>
                                <Typography variant='h3' sx={{ color: '#fff', fontFamily: 'Tahoma' }}>Thousand Journeys</Typography>
                            </Box>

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
                                        maxWidth: { xs: '100%', md: 300},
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
                                                position: 'relative',
                                                borderRadius: '5px'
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
                        <Paper sx={{ p: 1, bgcolor: 'grey' }}>
                            <Typography variant='h6'>section 3</Typography>
                        </Paper>
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'grey' }}>
                        <Paper sx={{ p: 1, bgcolor: 'grey' }}>
                            <Typography variant='h6'>section 4</Typography>

                        </Paper>
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }} sx={{ bgcolor: 'grey' }}>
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
                    </Grid>



                </Grid>

            </Box>
        </>
    )
}

export default Home