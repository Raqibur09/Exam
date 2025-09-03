import React from 'react'
import Container from './Container'
import Logo from "../assets/Hekto.png"
import { MdKeyboardArrowDown } from 'react-icons/md'
import { CiSearch } from 'react-icons/ci'

const Navbar = () => {
  return (
    <div className="bg-[#ffff]">
        <Container>
                <div className="py-4 items-center flex">
                        <div className="w-1/4">
                                <img src={Logo} alt="" />
                        </div>
                        <div className="w-2/4">
                        <ul className='flex gap-5'>
                                <li className='flex items-center gap-1'><a href="#"><span>Home</span></a><MdKeyboardArrowDown /></li>
                                <li><a href="#">Pages</a></li>
                                <li><a href="#">Product</a></li>
                                <li><a href="#">Blog</a></li>
                                <li><a href="#">Shop</a></li>
                                <li><a href="#">Contact</a></li>
                        </ul>
                        </div>
                        <div className="w-1/4 relative flex justify-end">
                        <input className='bg-[#D9D9D9] py-2 px-12 ' type="search" />
                        <CiSearch className='justify-end flex text-[white] bg-[#FB2E86] px-4 h-[40px] w-[50px] absolute right-0 top-[50%] translate-y-[-50%] ' />
                        </div>
                </div>
        </Container>
    </div>
  )
}

export default Navbar
