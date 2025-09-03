import React from 'react'
import Container from './Container'
import SOFA from "../assets/sofa.png"

const DiscountItem = () => {
  return (
    <div className="">
        <Container>
                <div className="">
                        <h2 className=' font-bold text-[30px] text-center py-5'>Discount Item</h2>
                </div>
                <div className=" cursor-pointer">
                        <img src={SOFA} alt="" />
                </div>
        </Container>
    </div>
  )
}

export default DiscountItem
