import React from "react";
import useGet from "../hooks/useGet";

export default function Test() {
  let products = useGet("https://ecommerce.routemisr.com/api/v1/products");
  console.log('products'+ products);
  let Categories = useGet("https://ecommerce.routemisr.com/api/v1/categories");
  console.log('Categories'+ Categories);
  let Brands = useGet("https://ecommerce.routemisr.com/api/v1/brands");
  console.log('Brands'+ Brands);

  return <div>Test</div>;
}
