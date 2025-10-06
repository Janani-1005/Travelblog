import React from 'react';
import Navbar from './components/NavBar';
import Hero from './components/Hero';
import BlogPosts from './components/BlogPosts';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import './App.css';
import './components/NavBar.css';
import './components/Hero.css';
import './components/BlogPosts.css';
import './components/ContactForm.css';
import './components/Footer.css';

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <BlogPosts />
      <ContactForm />
      <Footer />
    </>
  );
};

export default App;
