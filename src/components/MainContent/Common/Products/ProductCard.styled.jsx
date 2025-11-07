import styled from "styled-components";
import ProductCardComponent from "./ProductCardComponent";

const ProductCard = styled(ProductCardComponent)`

        width: 15%;
        min-width: 150px;
        padding: 10px 12px;
        border: 1px solid #cce7d0;
        border-radius: 15px;
        cursor: pointer;
        box-shadow: 20px 20px 30px rgba(0, 0, 0, 0.02);
        margin: 15px 0;
        transition: 0.3s ease;
    

    .card-img{
        width: 100%;
        border-radius: 10px;
        height: 220px;
    }

    .description{
        text-align: start;
        padding: 10px 0;
    }

    .details-image{
        width:30px;
        line-height: 40px;
        border-radius: 50px;
        background-color: #e8f6ea;
        border: 1px solid #cce7d0;
    }

`

export default ProductCard