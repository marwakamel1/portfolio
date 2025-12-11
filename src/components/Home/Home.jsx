import React from 'react'
import myImg from '../../assets/avataaars.svg'


export default function Home() {
  return (
    <div className='bg-page-secondary text-center p-page page-margin'>
      <img src={myImg} alt="home background" className='home-img mb-5' />
      <h1 className='text-uppercase fw-bold text-white mb-4'>start Framework</h1>
      <div className='d-flex align-items-center justify-content-center mb-3 gap-3'>
        <div className='separator'></div>
        <div><i class="fa-solid fa-star text-white fa-lg"></i></div>
        <div  className='separator'></div>
      </div>
      <p className='text-white fs-5'>Graphic Artist - Web Designer - Illustrator</p>
      </div>
  )
}
