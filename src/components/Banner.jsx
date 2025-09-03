import React from 'react'
import Ban from "../assets/promotional.png"
import Slider from 'react-slick';

const Banner = () => {

        var settings = {
                slidesToShow: 1,
                slidesToScroll: 1,
                arrows: false,
                dots: true,
        }
        return (
                <section>
                        <Slider {...settings}>
                                <div className="">
                                        <img src={Ban} alt="" />
                                </div>
                                <div className="">
                                        <img src={Ban} alt="" />
                                </div>
                                <div className="">
                                        <img src={Ban} alt="" />
                                </div>
                                <div className="">
                                        <img src={Ban} alt="" />
                                </div>
                                <div className="">
                                        <img src={Ban} alt="" />
                                </div>
                        </Slider>
                </section>
        )
}

export default Banner
