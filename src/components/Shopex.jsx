import React from 'react'
import Container from './Container'
import Support from "../assets/shopex.png"
import Un from "../assets/unique.png"

const Shopex = () => {
  return (
    <div className="py-5 ">
        <Container>
                <div className="flex justify-center">
                        <h1 className='py-3 text-[42px] text-[#151875] font-semibold'>What Shopex Offer!</h1>
                </div>

                <div className="flex">
                  <div className="">
                    <img className='' src={Support} alt="" />
                  </div>
                  <div className="">
                    <img className='' src={Support} alt="" />
                  </div>
                  <div className="">
                    <img className='' src={Support} alt="" />
                  </div>
                  <div className="">
                    <img className='' src={Support} alt="" />
                  </div>
                </div>
        </Container>
    </div>
  )
}

export default Shopex
