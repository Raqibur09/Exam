import React, { useContext } from 'react'
import Container from './Container'
import One from "../assets/chair.png"
import { ApiData } from './ContextApi'
import Slider from 'react-slick'
import { BsCart } from 'react-icons/bs'
import { CiHeart } from 'react-icons/ci'
import { FaRegHeart, FaSearchPlus } from 'react-icons/fa'
import { IoCartOutline } from 'react-icons/io5'
import { Link } from 'react-router-dom'

const LeatestProducts = () => {
        let data = useContext(ApiData)

        var PSlide = {
                slidesToShow: 3,
                slidesToScroll: 1,
                // dots: true,
                arrows: false,
        }

        return (
                <div className='py-12'>
                        <Container>
                                <div className="flex justify-center pt-10">
                                        <h2 className=' font-bold text-[30px]'>Leatest Products</h2>
                                </div>
                                <div className=" justify-between">
                                        <Slider {...PSlide} className='feature'>
                                                {data.map((item) => (
                                                        <div className="" key={item.id}>
                                                                <div className=" relative group cursor-pointer" >
                                                                        <Link to={"/product"}>
                                                                        <img src={item.thumbnail} alt="" />
                                                                        </Link>
                                                                        <div className="gap-5 w-full opacity-0 rounded-full group-hover:opacity-100 absolute left-[10%] bottom-[15%] cursor-pointer">
                                                                                <div className="">
                                                                                        <BsCart className='cursor-pointer my-3 ' />
                                                                                        <CiHeart className='cursor-pointer my-3 ' />
                                                                                        <FaSearchPlus className='cursor-pointer my-3 ' />
                                                                                </div>
                                                                        </div>
                                                                </div>
                                                                <div className="flex justify-between px-5">
                                                                        <h3 className='text-[#151875]'>{item.title}</h3>
                                                                        <p className='text-[#151875]'>${item.price}</p>
                                                                </div>

                                                        </div>
                                                ))}
                                        </Slider>
                                </div>
                        </Container>
                </div>
        )
}

export default LeatestProducts
