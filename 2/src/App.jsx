import React from 'react';
import P1 from './P1';
import Navbar from './Component/Navbar';
import Footer from './Component/Footer/Footer';
import Navbar2 from './Component/Navbar2';

const App = () => {
  return (
    <div>
        <Navbar></Navbar>
        <Navbar2></Navbar2>
        <Footer></Footer>
        <P1></P1>
    </div>
  );
};

export default App;