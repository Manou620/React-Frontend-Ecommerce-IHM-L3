import styled from "styled-components";
import CartItem from "./CartItem";

const StyledCartItem = styled(CartItem)`
    display: flex;
    justify-content: space-around;
    /* align-items: center; */

    .infos{
        font-weight: bolder;
        font-size: small;
        opacity: 0.7;
    }

    

    //quqntite
    .quantite{
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    .quantite .qte-value{
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
    }
    
    .quantite .qte-value button{
        border: none;
        font-weight: bolder;
        color: #331d2c;
        background-color: #fdfdfd;
        cursor: pointer;
    }

    .quantite .qte-value input{
        width: 30px;
        border: 1px solid #331d2c;
        border-radius: 5px;
        background-color: #eee;
        text-align: center;
        font-weight: bold;
        color: #331d2c;
    }

    //PU
    .price-shower{
        display: flex;
        flex-direction: column;
    }

    //total
    .total-unit{
        display: flex;
        flex-direction: column;
    }

`

export default StyledCartItem;