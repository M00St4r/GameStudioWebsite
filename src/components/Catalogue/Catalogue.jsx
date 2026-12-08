import ProductShop from "../Product/ProductShop/ProductShop"
import { useState } from 'react'

const Catalogue = () => {
    const [items, setItems] = useState([
        {
            id: 1,
            name: "Product 1",
            price: 10,
            prodTime: 1,
            description: "Product 1 is the best product",
            details: "7 Letters 1 Number",
            capsule: "link to img",
            preview: "link to img",
            categories: ["placeholder", "test"]
        },
        {
            id: 2,
            name: "Product 2",
            price: 5,
            prodTime: 2,
            description: "Product 2 is the worst product",
            details: "7 Letters 1 Number",
            capsule: "link to img",
            preview: "link to img",
            categories: ["placeholder", "test"]
        }
    ])

    let productArray = <ProductShop/>

    return(
        <div className='Catalogue'>
            Catalogue
            <div className="ProductsContainer">
                {productArray}
            </div>
        </div>
    )

}

export default Catalogue;