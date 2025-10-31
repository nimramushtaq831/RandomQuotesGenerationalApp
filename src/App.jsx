import React, { useEffect } from 'react'
import { useState } from 'react';
import QuoteCard from './components/QuoteCard';


function App() {
 const [quote, setquote] = useState(null);
 const [loading, setloading] = useState(true);

const fetchQuote = async()=>{
  setloading(true)
  try{const res= await fetch('https://dummyjson.com/quotes/random');
  const data = await res.json();
  setquote(data);
  }
  catch(err){
    console.error("Error feting quote :", err);
  }
  setloading(false);
}



useEffect(
  ()=>{
    console.log("Use Effect: Fetching first quote...");
    fetchQuote();
  },[]);

  return (
    

    <div  className=' h-full w-[80vh]  p-10 bg-blue-50 shadow-xl p-6 rounded-lg mx-auto mt-50 '>
    <h1 className='text-4xl font-bold  text-center '><span className='text-blue-800'>Nimra's </span>Random Quotes Generational App</h1>
    <QuoteCard
      quote={quote}
      loading={loading}
      onNewQuote={fetchQuote}
    />
    </div>
  );
}

export default App
