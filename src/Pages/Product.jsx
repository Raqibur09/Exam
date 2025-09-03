import React, { useContext } from 'react'
import Container from '../components/Container'
import { Link } from 'react-router-dom'
import { ApiData } from '../components/ContextApi'
import { IoGrid } from 'react-icons/io5'
import { FaList } from 'react-icons/fa'


const Product = () => {
  let info =useContext(ApiData)
  console.log(info)
  return (
    <div className="">
      <div className="bg-[#F6F5FF]">
        <Container>
                <div className="">
                  <h1 className=' font-bold text-[30px] '>Shop Grid Default</h1>
                        <p><Link to="/">Home</Link> / <Link to="/Product">Page</Link></p>
                </div>
        </Container>
      </div>

        <Container>
                <div className="flex pt-10">
                  <div className="w-2/6">
                  <div className="">
                    <h2 className=' text-[20px] font-semibold  pb-3'>Ecommerce Acceories & Fashion item </h2>
                    <p>About 9,620 results (0.62 seconds)</p>
                  </div>
                  </div>

                  <div className="w-1/6"></div>

                  <div className="w-1/6">
                  <div className="">
                  <label className='pr-3' htmlFor="">Per Page :</label>
                  <select className=' border-2 border-black opacity-30 py-2 px-4' name="" id="">
                    <option value="">06</option>
                    <option value="">12</option>
                    <option value="">18</option>
                  </select>
                  </div>
                  </div>

                  <div className="w-1/6">
                  <div className="">
                    <label className='pr-3' htmlFor="">Sort By:</label>
                    <select className=' border-2 border-black py-2 opacity-30 px-4' name="" id="">
                      <option  value="">Best Match</option>
                    </select>
                  </div>
                  </div>
                  <div className="w-1/6">
                  <div className=" flex items-center gap-3">
                  <label htmlFor="">View:</label>
                  <div className=" flex gap-2">
                    <IoGrid />
                    <FaList />
                  </div>
                  <select className='border-2 border-black opacity-30 py-2 px-6' name="" id="">
                    <option value=""></option>
                    <option value=""></option>
                    <option value=""></option>
                  </select>
                  </div>
                  </div>
                </div>
        </Container>
    </div>
  )
}

export default Product
