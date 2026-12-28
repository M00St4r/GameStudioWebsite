// const response = await axios.get("/shop/articles");

// console.log(response.data);

// pass product data using props
const ProductShop = (props) => {
    return (
        <div className='Product'>
            <img src={props.image} alt="" />
            {props.name}
        </div>
    )

}

export default ProductShop;