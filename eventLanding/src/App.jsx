import React from 'react';
import { Link } from 'react-router-dom';
import './header.css'; // Assuming you have some CSS for styling
import Header from './components/header';
import Schedule from './components/schedule';
import Footer from './components/footer';
import CallToAction from './components/callToAction';

function App() {
  return (
    <div className="App">
      <Header />
      <Schedule />
      <CallToAction />
      <Footer />

    </div>
  );
}

export default App;


                  