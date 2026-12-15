import instance from "../../../axiosURL";

const response = await instance.get("/articles");

console.log(response.data);

// pass product data using props
const ProductShop = (props) => {
    
    return(
        <div className='Product'>
            ProductShop
        </div>
    )

}

export default ProductShop;