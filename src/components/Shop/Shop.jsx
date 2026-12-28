import { Outlet } from "react-router-dom";
import ProductShop from "../Product/ProductShop/ProductShop";
import { useState } from "react"

import axios from "../../axiosURL";

import "./Shop.css";

const Shop = () => {

    const [products, setProducts] = useState([]);

    // request products from server
    const onLoad = () => {
        axios.get("/shop/articles").then((res) => {
            setProducts(res.data);
        }).catch((error) => {
            console.log(error);
        });// credentials = cookie
    }
    // get data
    onLoad()

    // map products to pass only needed data into ProductShop component
    const productsMap = products.map((value, index) => {
        if (!value.completed) {
            return (
                <ProductShop key={value._id} id={value._id} name={value.name} price={value.price} category={value.categoryId} shortdescription={value.shortdescription} quantity={value.quantity} description={value.description} subcategory={value.subcategory} image={value.href} />
            )
        }
    })

    return (
        <div className='Shop'>
            Shop
            <div className="ProductContainer">
                {productsMap}
            </div>
            <ProductShop />
            <Outlet />
        </div>
    )

}

export default Shop;