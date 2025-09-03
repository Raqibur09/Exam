import React from 'react'
import Header from '../components/Header'
import Navbar from '../components/Navbar'
import Banner from '../components/Banner'
import Feature from '../components/Feature'
import { ContextApi } from '../components/ContextApi'
import LeatestProducts from '../components/LeatestProducts'
import Shopex from '../components/Shopex'
import Unique from '../components/Unique'
import TrendingProduct from '../components/TrendingProduct'
import DiscountItem from '../components/DiscountItem'
import TopCategory from '../components/TopCategory'
import News from '../components/News'
import LeatestBlog from '../components/LeatestBlog'

const Home = () => {
  return (
    <>
    <Banner/>
    <Feature/>
    <ContextApi/>
    <LeatestProducts/>
    <Shopex />
    <Unique/>
    <TrendingProduct/>
    <DiscountItem/>
    <TopCategory/>
    <News/>
    <LeatestBlog/>
    </>
  )
}

export default Home
