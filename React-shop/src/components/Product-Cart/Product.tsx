import type { Product_Basic_Data } from "../../types/Product";
import { Star } from "./star";
import { NavLink } from "react-router";

export function Product_Cart({ product }: { product: Product_Basic_Data }) {

  const {
    _id,
    title,
    price,
    image,
    discountedPrice,
    stock
  } = product;



  return (
    <NavLink to={`/product/${_id}`} className="w-60 h-80 shrink-0  relative bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col ">


      <div className="relative w-full h-64 bg-gray-100 overflow-hidden flex items-center justify-center p-4">
        <img
          src={image + "?auto=compress&cs=tinysrgb&w=1200"}
          alt={title}
          loading="lazy"
          className="h-full object-cover lazyload"
        />


        {stock <= 15 && stock > 0 && (
          <span className="absolute top-4 left-1 bg-white text-red-600  border border-red-600 text-sm font-semibold px-2 py-0.5 rounded">
            Solo {stock} unidades
          </span>
        )}
      </div>


      <div className="p-4 flex flex-col">
        <div>

          <div className="flex flex-row justify-between">

            <h4 className="font-semibold text-gray-800 text-sm line-clamp-1 ">
              {title}
            </h4>
            <div>
              <Star rate={product.rating} />
            </div>

          </div>


          <div className="flex items-center gap-2 mt-2">

            {discountedPrice ?
              (
                <>
                  <span className="font-bold text-gray-900 text-base">
                    ${discountedPrice}$
                  </span>
                  <span className="text-gray-400 text-sm line-through">
                    ${price}$
                  </span>
                </>
              ) :
              (
                <span className="font-bold text-gray-900 text-base">
                  ${price}$
                </span>
              )}

          </div>

        </div>

      </div>

    </NavLink>
  );
}