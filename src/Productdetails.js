import React from 'react'
import { useParams } from 'react-router-dom'
import Rating from '@mui/material/Rating';

const Productdetails = () => {
    const { id } = useParams()
    const [product, setProduct] = useState(null)


    useEffect(() => {
        axios.get("https://backend-c8az.onrender.com/Addproducts")
            .then((res) => {
                const selected = res.data.find((item) => item._id === id)
                setProduct(selected)
            })
            .catch((err) => console.log(err))
    }, [id])

    if (!product) {
        return <h2>Product not found</h2>
    }

    return (
        <div >
            <img
                src={product.image}
                width= "350" height= "400"
            />

            <div>
                <h1>{product.name}</h1>
                <h2>${product.discountedprice}</h2>

                <div style={{ textDecoration: "line-through" }}>
                    ${product.price}
                </div>

                {product.description}
                <Rating
                    name="read-only"
                    value={product.rating}
                    readOnly
                    precision={0.5}
                />
                Stock: {product.stock}

                <button > Order Now </button>
            </div>

        </div>
    )
}

export default Productdetails
