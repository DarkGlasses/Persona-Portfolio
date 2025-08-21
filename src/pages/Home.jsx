import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

const Home = () => {
  return (
    <>
      <section id="Home">
        <div className="bg-clover bg-center bg-cover h-screen flex items-center justify-center text-center "
        style={{ backgroundImage: "url('/background.jpg')" }} >
          <div className='text rounded-full text-slate-950 '>
            <h1 className='text-6xl font-bold'>Hello my name is "Sitthichok kiddee"</h1>
            <p className='text-4xl p-3 font-semibold'>Mad genius programmer!</p>
          </div>

        </div>
      </section>
    </>
  )
}

export default Home
