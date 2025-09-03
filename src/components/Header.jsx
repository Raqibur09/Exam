import React from 'react'
import Container from './Container'
import { LuMail, LuUserRound } from 'react-icons/lu'
import { FaPhoneVolume } from 'react-icons/fa'
import { FiPhoneCall, FiShoppingCart } from 'react-icons/fi'
import { MdKeyboardArrowDown } from 'react-icons/md'
import { CiHeart, CiShoppingCart } from 'react-icons/ci'

const Header = () => {
  return (
    <div className="bg-[#7E33E0]">
        <Container>
                <div className="py-4  text-[#F1F1F1] text-[20px] items-center flex">
                        <div className="w-1/4 flex items-center gap-3">
                        <LuMail />
                        <h4 className=''>mhhasanul@gmail.com</h4>
                        </div>
                        <div className="w-1/4 flex items-center gap-3">
                        <FiPhoneCall />
                        <h4>(12345)67890</h4>
                        </div>
                        <div className="w-2/4 flex justify-end text-[20px] items-center">
                        <ul className='flex gap-5'>
                                <li className='flex gap-1 items-center'><a href="#"><span>English</span></a><MdKeyboardArrowDown /></li>
                                <li className='flex gap-1 items-center'><a href="#">USD </a><MdKeyboardArrowDown /></li>
                                <li className='flex gap-1 items-center'><a href="#">Login </a><LuUserRound /></li>
                                <li className='flex gap-1 items-center'><a href="#">Wishlist </a><CiHeart /></li>
                                
                                 <div className=" items-center">
                                <FiShoppingCart />
                                </div>
                        </ul> 
                        </div>
                </div>
        </Container>
    </div>
  )
}

export default Header
