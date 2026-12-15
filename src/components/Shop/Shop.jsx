import { Outlet } from "react-router-dom";
import ProductShop from "../Product/ProductShop/ProductShop";
const Shop = () => {

    return(
        <div className='Shop'>
            Shop
            <ProductShop />
            <Outlet />
        </div>
    )

}

export default Shop;