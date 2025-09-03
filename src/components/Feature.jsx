import React from 'react'
import Container from './Container'
import One from "../assets/one.png"
import Two from "../assets/two.png"
import Three from "../assets/three.png"
import Four from "../assets/four.png"
import { IoCartOutline } from 'react-icons/io5'
import { FaRegHeart, FaSearchPlus } from 'react-icons/fa'
import Slider from 'react-slick'

const Feature = () => {

  return (
    <div className="py-10">
      <Container>
        <h1 className=' text-center py-5 font-bold text-[30px]'>Featured Products</h1>
          <div className=" flex px-12 justify-between">

            <div className="">
              <div className="h-[200px]  w-[200px] bg-[#F6F7FB] relative group">
                <img className=' absolute left-[50%] top-[50%] translate-[-50%]' src={One} alt="" />
                <div className=" absolute bottom-[-100px] left-[50%] translate-x-[-50%] w-full  hover:text-white hover:bg-[#2F1AC4]">
                  <h4 className='text-center'>Cantilever chair</h4>
                  <div className="flex gap-3 justify-center py-3">
                    <div className="border-2 border-[#05E6B7] w-[10px]"></div>
                    <div className="border-2 border-[#F701A8] w-[10px]"></div>
                    <div className="border-2 border-[#FFEAC1] w-[10px]"></div>
                  </div>
                  <div className="text-center">
                    <h6>Code - Y523201</h6>
                    <p>$42.00</p>
                  </div>
                </div>
                <div className="flex gap-3 opacity-0 group-hover:opacity-100 duration-300 ml-[20px] pt-5">
                  <IoCartOutline className=' cursor-pointer' />
                  <FaRegHeart className=' cursor-pointer' />
                  <FaSearchPlus className=' cursor-pointer' />
                </div>
              </div>
            </div>

            <div className="">
              <div className="h-[200px]  w-[200px] bg-[#F6F7FB] relative   group">
                <img className=' absolute left-[50%] top-[50%] translate-[-50%]' src={Two} alt="" />
                <div className=" absolute bottom-[-100px] left-[50%] translate-x-[-50%] w-full  hover:text-white hover:bg-[#2F1AC4]">
                  <h4 className='text-center'>Cantilever chair</h4>
                  <div className="flex gap-3 justify-center py-3">
                    <div className="border-2 border-[#05E6B7] w-[10px]"></div>
                    <div className="border-2 border-[#F701A8] w-[10px]"></div>
                    <div className="border-2 border-[#FFEAC1] w-[10px]"></div>
                  </div>
                  <div className="text-center">
                    <h6>Code - Y523201</h6>
                    <p>$42.00</p>
                  </div>
                </div>
                <div className="flex gap-3 opacity-0 group-hover:opacity-100 ml-[20px] pt-5">
                  <IoCartOutline className=' cursor-pointer' />
                  <FaRegHeart className=' cursor-pointer' />
                  <FaSearchPlus className=' cursor-pointer' />
                </div>
              </div>
            </div>

            <div className="">
              <div className="h-[200px]  w-[200px] bg-[#F6F7FB] relative   group">
                <img className=' absolute left-[50%] top-[50%] translate-[-50%]' src={Three} alt="" />
                <div className=" absolute bottom-[-100px] left-[50%] translate-x-[-50%] w-full  hover:text-white hover:bg-[#2F1AC4]">
                  <h4 className='text-center'>Cantilever chair</h4>
                  <div className="flex gap-3 justify-center py-3">
                    <div className="border-2 border-[#05E6B7] w-[10px]"></div>
                    <div className="border-2 border-[#F701A8] w-[10px]"></div>
                    <div className="border-2 border-[#FFEAC1] w-[10px]"></div>
                  </div>
                  <div className="text-center">
                    <h6>Code - Y523201</h6>
                    <p>$42.00</p>
                  </div>
                </div>
                <div className="flex gap-3 opacity-0 group-hover:opacity-100 ml-[20px] pt-5">
                  <IoCartOutline className=' cursor-pointer' />
                  <FaRegHeart className=' cursor-pointer' />
                  <FaSearchPlus className=' cursor-pointer' />
                </div>
              </div>
            </div>

            <div className="">
              <div className="h-[200px]  w-[200px] bg-[#F6F7FB] relative   group">
                <img className=' absolute left-[50%] top-[50%] translate-[-50%]' src={Four} alt="" />
                <div className=" absolute bottom-[-100px] left-[50%] translate-x-[-50%] w-full  hover:text-white hover:bg-[#2F1AC4]">
                  <h4 className='text-center'>Cantilever chair</h4>
                  <div className="flex gap-3 justify-center py-3">
                    <div className="border-2 border-[#05E6B7] w-[10px]"></div>
                    <div className="border-2 border-[#F701A8] w-[10px]"></div>
                    <div className="border-2 border-[#FFEAC1] w-[10px]"></div>
                  </div>
                  <div className="text-center">
                    <h6>Code - Y523201</h6>
                    <p>$42.00</p>
                  </div>
                </div>
                <div className="flex gap-3 opacity-0 group-hover:opacity-100 ml-[20px] pt-5">
                  <IoCartOutline className=' cursor-pointer' />
                  <FaRegHeart className=' cursor-pointer' />
                  <FaSearchPlus className=' cursor-pointer' />
                </div>
              </div>
            </div>

          </div>
      </Container>
    </div>
  )
}

export default Feature
