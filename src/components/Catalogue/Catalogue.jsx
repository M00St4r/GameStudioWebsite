
const Catalogue = () => {
    const items = [
        {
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
            name: "Product 2",
            price: 5,
            prodTime: 2,
            description: "Product 2 is the worst product",
            details: "7 Letters 1 Number",
            capsule: "link to img",
            preview: "link to img",
            categories: ["placeholder", "test"]
        }
    ]

    

    return(
        <div className='Catalogue'>
            Catalogue
        </div>
    )

}

export default Catalogue;