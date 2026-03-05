"use client";

import { ProductType } from "@/types";
import Link from "next/link";
import Image from "next/image";
import { ShoppingCartIcon } from "lucide-react";
import {useState} from "react";

function ProductsCard({ product }: { product: ProductType }) {
    const [productTypes, setProductTypes] = useState({
        size: product.sizes[0],
        color: product.colors[0]
    });

    const handleTypeChange = (type: "size" | "color", value: string) => {
        setProductTypes((prev) => ({
            ...prev,
            [type]: value
        }));
    }
  return (
    <div className="shadow-lg rounded-lg overflow-hidden">
      {/*image*/}
      <Link href={`/products/${product.id}`}>
        <div className="relative aspect-2/3">
          <Image
            src={product.images[productTypes.color]}
            alt={product.name}
            fill
            className="w-full h-48 object-cover hover:scale-105 transition-all duration-300"
          />
        </div>
      </Link>
      {/*details*/}
      <div className="flex flex-col gap-4 p-4">
        <h1 className="font-medium">{product.name}</h1>
        <p className="text-sm text-gray-500">{product.shortDescription}</p>
        {/*Product types*/}
        <div className="flex items-flex items-center text-xs gap-2">
          {/*Sizes*/}
          <div className="flex flex-col gap-1">
            <span className="text-gray-500">Size</span>
            <select name="Size" className="ring ring-gray-500 rounded-md px-2 py-1"
            onChange={(e) => handleTypeChange("size", e.target.value)}>
                {product.sizes.map((size) => (
                    <option key={size} value={size}>{size.toUpperCase()}</option>
                ))}
            </select>
          </div>
          {/*Colors*/}
          <div className="flex flex-col gap-1">
            <span className="text-gray-500">Color</span>
            <div className="flex items-center gap-2">
              {product.colors.map((color) => (
                <div
                  key={color}
                  className={`w-6 h-6 rounded-full border border-gray-300 cursor-pointer hover:ring-2 hover:ring-gray-500 transition-all duration-300 ${productTypes.color === color ? 'ring-2 ring-gray-500' : ''}`}
                  style={{ backgroundColor: color }}
                  onClick={()=>handleTypeChange("color", color)}
                >
                </div>
              ))}
            </div>
          </div>
         </div>
         {/*Price and add to cart*/}
         <div className="flex items-center justify-between">
           <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
           <button className="flex items-center gap-2 text-black text-sm px-4 py-2 rounded-md font-medium ring ring-gray-300 shadow-lg cursor-pointer hover:text-white hover:bg-black transition-all duration-300">
            <ShoppingCartIcon className="w-4 h-4"/>
            Add to Cart
           </button>
         </div>
      </div>
    </div>
  );
}

export default ProductsCard;
