import React from 'react'
import Container from './Container'
import Logo from "../assets/Hekto.png"

const Footer = () => {
  return (
    <div className="bg-[#E7E4F8] py-7">
        <Container>
                <div className="flex justify-between">
                        <div className="w-1/4">
                                <div className="py-5">
                                        <img src={Logo} alt="" />
                                </div>
                                <div className="">
                                        <input className='bg-white py-1 px-6' type="Email" placeholder='Enter Email Address'/>
                                        <button className='bg-[#FB2E86] py-1 px-4 text-white'>Sign Up</button>
                                </div>
                                <div className="py-3">
                                        <p className='py-3'>Contact Info</p>
                                        <p>17 Princess Road, London, Greater London NW1 8JR, UK</p>
                                </div>
                        </div>

                        <div className="w-1/4">
                        <div className="px-3">
                                <h3 className=' font-semibold'>Catagories</h3>
                                <ul className=' '>
                                        <li className='py-2'><a href="#">Laptops & Computers</a></li>
                                        <li className='py-2'><a href="#">Cameras & Photography</a></li>
                                        <li className='py-2'><a href="#">Smart Phones & Tablets</a></li>
                                        <li className='py-2'><a href="#">Video Games & Consoles</a></li>
                                        <li className='py-2'><a href="#">Waterproof Headphones</a></li>
                                </ul>
                        </div>
                        </div>
                        <div className="">
                                <div className="px-3">
                                <h3 className=' font-semibold'>Customer Care</h3>
                                <ul className=' '>
                                        <li className='py-2'><a href="#">My Account</a></li>
                                        <li className='py-2'><a href="#">Discount</a></li>
                                        <li className='py-2'><a href="#">Returns</a></li>
                                        <li className='py-2'><a href="#">Orders History</a></li>
                                        <li className='py-2'><a href="#">Order Tracking</a></li>
                                </ul>
                        </div>
                        </div>
                        <div className="">
                                <div className="px-3">
                                <h3 className=' font-semibold'>Pages</h3>
                                <ul className=' '>
                                        <li className='py-2'><a href="#">Blog</a></li>
                                        <li className='py-2'><a href="#">Browse the Shop</a></li>
                                        <li className='py-2'><a href="#">Category</a></li>
                                        <li className='py-2'><a href="#">Pre-Built Pages</a></li>
                                        <li className='py-2'><a href="#">Visual Composer Elements</a></li>
                                        <li className='py-2'><a href="#">WooCommerce Pages</a></li>
                                </ul>
                        </div>
                        </div>
                </div>

                <div className="">
                        <div className="">
                                <p>©Webecy - All Rights Reserved</p>
                        </div>
                </div>
        </Container>
    </div>
  )
}

export default Footer
