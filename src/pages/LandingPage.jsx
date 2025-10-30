import React from 'react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div style={{
      backgroundImage: 'url(https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1500&q=60)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      height: '80vh',
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      padding: '20px'
    }}>
      <h1 style={{ fontSize: '48px', margin: 0 }}>PlantCo</h1>
      <p style={{ maxWidth: 600, fontSize: '18px' }}>
        We bring healthy, beautiful houseplants to your home. Easy care, high quality, delivered with love.
      </p>
      <Link to="/products"><button style={{ marginTop: 12 }}>Get Started</button></Link>
    </div>
  );
}
