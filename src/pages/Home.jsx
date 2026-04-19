import React from "react";
import Hero from '../components/Home/Hero';
import About from '../components/Home/About';
import Services from '../components/Home/Services';
import Doctors from '../components/Home/Doctors';
import Blog from '../components/Home/Blog';
import Contact from '../components/Home/Contact';

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Doctors />
      <Blog />
      <Contact />
    </>
  );
};

export default Home;