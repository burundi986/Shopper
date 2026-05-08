import React from 'react'
import './Offers.css'
import exclusive_image from '../Assets/exclusive_image.png'

export const Offers = () => {
  return (
    <div className='offers'>
        <div className="Offers-left">
          <h1>Exclusive</h1>
          <h1>Offers For You</h1>
          <p>ONLY ON BEST SELLERS PRODUCT</p>
          <button className='button'>Check now</button>
        </div>
        <div className="Offers-right">
          <img src={exclusive_image} alt="exclusive image" />

        </div>

    </div>
  )
}
