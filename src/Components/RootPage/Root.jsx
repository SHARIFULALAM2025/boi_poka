import React from 'react';
import Container from '../Container/Container';
import Navbar from '../Header/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Header/Footer';

const Root = () => {
    return (
        <div>
            <Container>
                <Navbar></Navbar>
                <Outlet></Outlet>
                <Footer></Footer>
            </Container>

        </div>
    );
};

export default Root;