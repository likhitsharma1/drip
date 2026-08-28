import React, { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'
import ProductCard from '../Components/ProductCard'
import { axiosInstance } from '../config/axiosinstance'

const Productpage = () => {
 const [ProductsData, setProductsData] = useState([])
 let getProductData = async () => {
    try {
        let res = await axiosInstance.get('/products');
        console.log(res);
        setProductsData(res.data);
    } catch (error) {

    }

 };
 useEffect(() => {
    getProductData();
 }, [])

  return (
    <div className="min-h-screen bg-[#FBF7FF] px-6 py-12 sm:px-10">

      {/* Page header */}
      <div className="mx-auto mb-12 max-w-6xl text-center">
        <span className="inline-block rotate-2 rounded-full border-2 border-[#14121F] bg-[#FF3D8A] px-4 py-1.5 font-mono-alt text-xs font-bold uppercase tracking-widest text-white shadow-[3px_3px_0_#14121F]">
          fresh drops
        </span>
        <h1 className="mt-5 font-display text-4xl font-extrabold text-[#14121F] sm:text-5xl">
          shop the catalog
        </h1>
        <p className="mx-auto mt-3 max-w-md text-[#14121F]/60">
          Every product, every price, every vibe — all in one grid.
        </p>
      </div>

      {/* Grid fills the screen */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 place-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {
            ProductsData.map((val, i) => (
               <ProductCard key={val.id} product={val} index={i} />
            ))
        }
      </div>

      {ProductsData.length === 0 && (
        <p className="mt-20 text-center font-mono-alt text-sm text-[#14121F]/40">
          loading products…
        </p>
      )}
    </div>
  )
}

export default Productpage