import { AppBar, Avatar, Box, Button, Container, IconButton, Menu, MenuItem, Toolbar, Tooltip, Typography } from '@mui/material'
import AdbIcon from '@mui/icons-material/Adb';
import MenuIcon from '@mui/icons-material/Menu';
import React from 'react'
import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';

const Mainwindow = () => {

    // const pages = ['Home', 'Destinations', 'Contact', 'About'];
    const pages = [
        { name: 'Home', path: '/main/home' },
        { name: 'Contact', path: '/main/contact' },
    ];

    const location = useLocation();
    const navigate = useNavigate();

    const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];

    const [anchorElNav, setAnchorElNav] = useState(null);
    const [anchorElUser, setAnchorElUser] = useState(null);


    const handleOpenNavMenu = (event) => {
        setAnchorElNav(event.currentTarget)
    }
    const handleCloseNavMenu = () => {
        setAnchorElNav(null);
    }
    const handleOpenUserMenu = (event) => {
        setAnchorElUser(event.currentTarget);
    }
    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };


    return (
        <>
            <Box>
                <AppBar position="static" sx={{ bgcolor: '#034743' }}>
                    <Container maxWidth="xl">
                        <Toolbar disableGutters>
                            {/* For Mobile Windows */}
                            <AdbIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} />
                            <Typography
                                variant="h6"
                                noWrap
                                // component="a"
                                // href="#app-bar-with-responsive-menu"
                                sx={{
                                    mr: 2,
                                    display: { xs: 'none', md: 'flex' },
                                    fontFamily: 'monospace',
                                    fontWeight: 700,
                                    letterSpacing: '.3rem',
                                    color: 'inherit',
                                    textDecoration: 'none',
                                }}
                            >
                                TOURS
                            </Typography>

                            <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
                                <IconButton
                                    size="large"
                                    aria-label="account of current user"
                                    aria-controls="menu-appbar"
                                    aria-haspopup="true"
                                    onClick={handleOpenNavMenu}
                                    color="inherit"
                                >
                                    <MenuIcon />
                                </IconButton>
                                <Menu
                                    id="menu-appbar"
                                    anchorEl={anchorElNav}
                                    anchorOrigin={{
                                        vertical: 'bottom',
                                        horizontal: 'left',
                                    }}
                                    keepMounted
                                    transformOrigin={{
                                        vertical: 'top',
                                        horizontal: 'left',
                                    }}
                                    open={Boolean(anchorElNav)}
                                    onClose={handleCloseNavMenu}
                                    sx={{ display: { xs: 'block', md: 'none' } }}
                                >
                                    {pages.map((page) => (
                                        <MenuItem
                                            key={page.name}
                                            // onClick={handleCloseNavMenu}
                                            // sx={{
                                            //     bgcolor: 'green',
                                            //     '&:hover': {bgcolor: 'red'}
                                            // }}
                                            onClick={() => {
                                                handleCloseNavMenu();
                                                navigate(page.path);
                                            }}
                                        >
                                            <Typography sx={{ textAlign: 'center'}}>{page.name}</Typography>
                                        </MenuItem>
                                    ))}
                                </Menu>
                            </Box>
                            {/* For Desktop Windows */}
                            <AdbIcon sx={{ display: { xs: 'flex', md: 'none' }, mr: 1 }} />
                            <Typography
                                variant="h5"
                                noWrap
                                component="a"
                                // href="#app-bar-with-responsive-menu"
                                sx={{
                                    mr: 2,
                                    display: { xs: 'flex', md: 'none' },
                                    flexGrow: 1,
                                    fontFamily: 'monospace',
                                    fontWeight: 700,
                                    letterSpacing: '.3rem',
                                    color: 'inherit',
                                    textDecoration: 'none',
                                }}
                            >
                                TOURS
                            </Typography>
                            <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, gap: 1 }}>
                                {pages.map((page) => {
                                    const isActive = page.path === location.pathname;
                                    return (
                                        <Button
                                            key={page.name}
                                            onClick={() => navigate(page.path)}
                                            // onClick={handleCloseNavMenu}

                                            sx={{
                                                my: 2, color: 'white',
                                                display: 'block',
                                                transition: '0.3s ease',
                                                bgcolor: isActive ? 'rgba(255, 255, 255, 0.15)' : 'transparent',
                                                // borderBottom: isActive ? '3px solid #fff' : '3px solid transparent',
                                                '&:hover': {
                                                    // bgcolor: 'primary.main',
                                                    bgcolor: '#0c978c'
                                                }
                                            }}
                                        >
                                            {page.name}
                                        </Button>
                                    )
                                })}
                            </Box>
                            <Box>
                                <Typography sx={{ mr: 1 }}>{location.pathname}</Typography>
                            </Box>
                            {/* <Box sx={{ flexGrow: 0 }}>
                                <Tooltip title="Open settings">
                                    <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                                        <Avatar alt="Remy Sharp" src="/static/images/avatar/2.jpg" />
                                    </IconButton>
                                </Tooltip>
                                <Menu
                                    sx={{ mt: '45px' }}
                                    id="menu-appbar"
                                    anchorEl={anchorElUser}
                                    anchorOrigin={{
                                        vertical: 'top',
                                        horizontal: 'right',
                                    }}
                                    keepMounted
                                    transformOrigin={{
                                        vertical: 'top',
                                        horizontal: 'right',
                                    }}
                                    open={Boolean(anchorElUser)}
                                    onClose={handleCloseUserMenu}
                                >
                                    {settings.map((setting) => (
                                        <MenuItem key={setting} onClick={handleCloseUserMenu}>
                                            <Typography sx={{ textAlign: 'center' }}>{setting}</Typography>
                                        </MenuItem>
                                    ))}
                                </Menu>
                            </Box> */}
                        </Toolbar>
                    </Container>
                </AppBar>
                <Box component='main' sx={{ flexGrow: 1, p: 0 }}>
                    <Outlet />
                </Box>
            </Box>
        </>
    )
}

export default Mainwindow