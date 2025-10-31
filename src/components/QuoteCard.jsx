import React from 'react'

const QuoteCard = ({quote, loading, onNewQuote}) => {
  return (
    <div className=' items-center justify-betweens flex flex-col m-5'>
      {loading?(
        <p className='text-gray-400 font-bold text-lg'>loading...</p>
      ):(
        <>
            <p className='text-gray-600 text-lg font-mono text-center'>"{quote?.quote}"</p>
            <p className='text-gray-400 font-bold'>-{quote?.author}</p>
        </>
      )
      }
      <button className='px-10 py-3 bg-blue-400 rounded-2xl text-white font-bold mt-3 hover:bg-blue-600 cursor-pointer ' onClick={onNewQuote}>New Quote</button>
    </div>
  )
}

export default QuoteCard
