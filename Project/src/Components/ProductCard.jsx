import React from "react";

const ProductCard = ({ product, index = 0 }) => {
  return (
    <div
      style={{ animation: `cardIn 0.5s ease both`, animationDelay: `${index * 80}ms` }}
      className="group relative w-full max-w-sm rotate-1 overflow-hidden rounded-[28px] border-[3px] border-[#14121F] bg-white shadow-[6px_6px_0_#14121F] transition-all duration-300 hover:-translate-y-2 hover:rotate-0 hover:shadow-[12px_12px_0_#5B4CFF]"
    >

      {/* Corner blob decoration */}
      <div className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full bg-[#FF3D8A] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30" />

      {/* Product Image */}
      <div className="relative flex h-72 items-center justify-center overflow-hidden border-b-[3px] border-[#14121F] bg-[#FBF7FF] p-6">

        <span className="absolute left-4 top-4 z-10 -rotate-3 rounded-full border-2 border-[#14121F] bg-[#FF8A3D] px-3 py-1 font-mono-alt text-xs font-bold capitalize text-[#14121F] shadow-[2px_2px_0_#14121F]">
          {product?.category}
        </span>

        {/* spinning sparkle */}
        <span className="absolute right-4 top-4 z-10 text-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100 animate-[spin_5s_linear_infinite]">
          ✦
        </span>

        <img
          src={product?.image}
          alt={product?.title}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-2"
        />
      </div>

      {/* Product Details */}
      <div className="relative p-6">

        <h2 className="line-clamp-2 min-h-[3.5rem] font-display text-base font-bold leading-6 text-[#14121F] transition group-hover:text-[#5B4CFF]">
          {product?.title}
        </h2>

        <div className="mt-3 flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-full border-2 border-[#14121F] bg-[#C6FF3D] px-2 py-0.5">
            <span className="text-sm">★</span>
            <span className="font-mono-alt text-xs font-bold text-[#14121F]">
              {product?.rating?.rate}
            </span>
          </div>

          <span className="font-mono-alt text-xs text-[#14121F]/40">
            ({product?.rating?.count} reviews)
          </span>
        </div>

        <p className="mt-4 line-clamp-3 text-sm leading-6 text-[#14121F]/60">
          {product?.description}
        </p>

        <div className="mt-6 flex items-center justify-between border-t-2 border-dashed border-[#14121F]/15 pt-5">

          <div>
            <p className="font-mono-alt text-[10px] font-bold uppercase tracking-widest text-[#14121F]/40">
              Price
            </p>
            <p className="font-display text-2xl font-extrabold text-[#FF3D8A]">
              ${product?.price}
            </p>
          </div>

          <button className="rounded-full border-2 border-[#14121F] bg-[#14121F] px-5 py-3 text-sm font-bold text-white shadow-[3px_3px_0_#C6FF3D] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5B4CFF] hover:shadow-[3px_3px_0_#14121F] active:translate-y-0">
            Add to Cart
          </button>

        </div>
      </div>
    </div>
  );
};

export default ProductCard;