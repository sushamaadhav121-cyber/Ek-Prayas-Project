import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './navbar/Navbar';

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="container mt-3">
        <Outlet />
      </div>
    </>
  );
}