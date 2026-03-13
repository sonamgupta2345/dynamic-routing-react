import React, { useEffect, useState } from 'react'
import Hero from '../component/Hero'
import axios from 'axios'
import { Link, useParams } from 'react-router-dom'
import ProductCard from '../component/ProductCard'
export default function Shop() {
  const { slug } = useParams();
  const [product, setProduct] = useState([])
  const [category, setCategory] = useState([])
  function getproduct() {
    let API = "https://dummyjson.com/products";
    if (slug != null) {
      API = `https://dummyjson.com/products/category/${slug}`
    }
    axios.get(API).then(
      (response) => {
        console.log(response)
        setProduct(response.data.products)
      }
    )
      .catch(
        (error) => {
          setProduct([])

        }
      )
  }

  useEffect(() => {
     getproduct()
  }, [slug])


  function getcategory() {
    axios.get("https://dummyjson.com/products/categories")
      .then((response) => {
        setCategory(response.data)

      })
      .catch((error) => {
        setCategory([])
      })
  }
  useEffect(() => {
    getcategory()
  }, [])

  return (
    <div>
      <Hero
        title="Welcome to Ishop store"
        subtitle="Discover the best products at unbeatable prices."
        buttonText="Shop Now"
        bgImage="store.jpg"
      />
      <div className='max-w-7xl  px-6 py-10 grid grid-cols-5 gap-10 '>
        <div className='col-span-1 '>
          <ul>
            <Link to= "/shop">
              <li className="bg-green-500 hover:bg-green-900 cursor-pointer hover:-translate-x-2 duration-75 mb-3 text-white font-medium px-6 py-2 rounded-xl">All</li>
            </Link>
            {
              category.map((items) => (
                <li key={items.slug}>
                  <Link
                    to={`/shop/${items.slug}`}
                    className="block bg-green-500 hover:bg-green-900 cursor-pointer hover:-translate-x-2 duration-75 mb-3 text-white font-medium px-6 py-2 rounded-xl"
                  >
                    {items.name}
                  </Link>
                </li>
              ))
            }
          </ul>
        </div>
        <div className="col-span-4 ">
          <div className="grid grid-cols-4 mx-auto gap-12">
           {product.map((item) => (
  <ProductCard
    key={item.id}
    id={item.id}   // 👈 YE IMPORTANT HAI
    image={item.thumbnail}
    title={item.title}
    price={item.price}
    rating={item.rating}
    discount={item.discountPercentage}
  />
))}
          </div>
        </div>
      </div>

    </div>
  )
}
