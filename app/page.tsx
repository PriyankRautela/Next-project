import Link from 'next/link';
import React from 'react';

const Home = () => {

  return (
    <div>
      <button><Link href='/Todo'>Add Todo</Link></button>
      
    </div>
  );
}

export default Home;
