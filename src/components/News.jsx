import React from 'react'
import Container from './Container'
import N from "../assets/news.png"
import I from "../assets/ima.png"

const News = () => {
        return (
                <div className="">
                        <div className="">
                                <img src={N} alt="" />
                        </div>
                        <Container>
                        <div className="py-5">

                                <div className="">
                                        <img src={I} alt="" />
                                </div>
                        </div>
                        </Container>
                </div>
        )
}

export default News
