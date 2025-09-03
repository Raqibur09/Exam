import React from 'react'
import Container from './Container'
import Lo from "../assets/lo.png"
import Lt from "../assets/lt.png"
import Lth from "../assets/lth.png"

const LeatestBlog = () => {
        return (
                <div className="">
                        <Container>
                                <div className="py-7">
                                        <h1 className=' font-bold text-[30px] text-center'>Leatest Blog</h1>
                                </div>
                                <div className="flex">

                                        <div className="">
                                                <div className="">
                                                        <img src={Lo} alt="" />
                                                </div>
                                        </div>
                                        <div>
                                                <div className="">
                                                        <img src={Lt} alt="" />
                                                </div>
                                        </div>
                                        <div>
                                                <div className="">
                                                        <img src={Lth} alt="" />
                                                </div>
                                        </div>
                                </div>
                        </Container>
                </div>
        )
}

export default LeatestBlog
