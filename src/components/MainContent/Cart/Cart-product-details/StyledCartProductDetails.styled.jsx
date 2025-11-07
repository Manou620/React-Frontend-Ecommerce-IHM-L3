import styled from "styled-components";


const StyledCartProductDetails = styled.div`

    display:flex ;
    height: 150px;
    gap: 15px;

    img {

    }

    .product-details{
        display: flex;
        flex-direction: column;
        justify-content: space-around;
        max-width: 120px;
    }

    .nom-produit{
        font-weight: bold;
        color: #331d2c;
        font-size: 120%;
    }
    .marque{
        font-weight: bolder;
        color: #a78295;
    }

    .variations{
        display: flex;
        flex-direction: column;
        font-size: small;
        color: #474747;
        font-weight: bolder;
        overflow: scroll;
    }

    //ScrollBar
    .variations::-webkit-scrollbar{
        width: 5px;
    }
    .variations::-webkit-scrollbar-track{
        background:#f1f1f1;
    }
    .variations::-webkit-scrollbar-thumb{
        background:#888;
    }
    .variations::-webkit-scrollbar-thumb:hover{
        background:#555;
    }

`

export default StyledCartProductDetails;