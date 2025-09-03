import React, { useContext } from 'react'
import Container from './Container'
import One from "../assets/one.png"
import { ApiData } from './ContextApi'
import Slider from 'react-slick'
import Gr from "../assets/group 154.png"
import Gro from "../assets/group 155.png"
import Tp from "../assets/rr.png"
import To from "../assets/to.png"
import Tt from "../assets/t.png"

const TrendingProduct = () => {
        let info =useContext(ApiData)
        console.log(info)

        var TrendingSlider = {
                slidesToShow: 4,
                slidesToScroll: 1,
                // dots: true,
                arrows: false,
        }
  return (
    <div className="py-7">
        <Container>
                <h1 className='text-center pt-10 pb-5 text-[30px] font-bold'>Trending Products</h1>
                <Slider {...TrendingSlider}>

                        {info.map((item)=>(
                                <div className="w-[270px] h-[350px]bg-[#FFFFFF]">
                        <div className="">
                                <div className="w-[300px] h-[300px] bg-[#F5F6F8]">
                                        <img src={item.thumbnail} alt="" />
                                </div>
                        </div>
                        <div className="text-center py-3">
                                <h3 className='py-2'>{item.title}</h3>
                                <p>${item.price}</p>
                        </div>
                </div>
                        ))}
                        </Slider>

                        <div className="flex cursor-pointer">
                                <div className="">
                                        <img src={Gr} alt="" />
                                </div>
                                <div className="">
                                        <img src={Gro} alt="" />
                                </div>
                                <div className="">
                                        <div className="pt-8">
                                                <img src={To} alt="" />

                                        </div>
                                        <div className="py-6">
                                                <img src={Tp} alt="" />
                                        </div>
                                        <div className="">
                                                <img src={Tt} alt="" />

                                        </div>
                                </div>
                        </div>
        </Container>
    </div>
  )
}

export default TrendingProduct
