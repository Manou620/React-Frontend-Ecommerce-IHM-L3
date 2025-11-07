import styled from "styled-components";
import MainCart from "./MainCart";

const StyledMainCart = styled(MainCart)`

    .main-cart-container{
        display: grid;
        grid-template-columns: 3fr 1fr;
        gap: 10px;
    }

    //order
    .order-list{
        
    }

    .title{
        display: flex;
        justify-content: space-between;
        padding-inline: 50px;
        padding-block: 10px;
    }

    .title--{
        font-size: 130%;
        font-weight: bold;
    }

    .cart-list{
        display: flex;
        flex-direction: column;
        gap: 15px;
        padding: 5px;
        max-height: 420px;
        overflow: scroll;
    }

    //ScrollBar
    .cart-list::-webkit-scrollbar{
        width: 5px;
    }
    .cart-list::-webkit-scrollbar-track{
        background:#f1f1f1;
    }
    .cart-list::-webkit-scrollbar-thumb{
        background:#888;
    }
    .cart-lists::-webkit-scrollbar-thumb:hover{
        background:#555;
    }

    //summary
    .order-summary{
        padding: 10px;
        background-color: #eee;
    }
    
    .order-summary-details{
        display: flex;
        flex-direction: column;
        gap: 20px;
    }

    hr{
        width: 80%;
    }

    .t-container{
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;

    }

    //button
    .cart-action{
        display: grid;
        /* justify-content: space-between;
        align-items: center; */
        grid-template-columns: 1fr 1fr;
        gap: 10px;
        padding-inline: 15px;
    }

    .cart-action button{
        padding-inline: 15px;
        padding-block: 5px;
    }

    button.cancel{
        border: 1px solid red;
        color: red;
        background-color: #eee;
        border-radius: 15px;
    }
    
    button.submit{
        border: 1px solid #a78295;
        color: #eee;
        background-color: #331d2c;
        border-radius: 15px;
    }

    //options
    .options{
        display: flex;
        align-items: center;
        justify-content: space-between;
    }

    .options .links{
        font-size: small;
        font-weight: bold;
        color: #8f909d;
    }
`

export default StyledMainCart