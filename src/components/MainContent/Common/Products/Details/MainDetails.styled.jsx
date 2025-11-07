import styled from "styled-components";
import MainDetails from "./MainDetails";

const StyledMainDetails = styled(MainDetails)`
    margin: 0;

    .main-body{
        margin: 0;
        padding: 15px;
        display: grid;
        grid-template-columns: 2fr 3fr;
        gap: 10px;
    }

    .page-title{
        padding-inline:50px;
        padding-block: 10px;
        margin: 0;
    }

    .page-title h3{
        padding: 0;
        margin: 0;
        color: #331d2c;
    }



    //detailContainer : rigth-section
    .details-container{
        display: grid;
        grid-template-columns: 1fr;
        grid-template-rows: 1fr 2fr;
        gap: 8px;
        width: 95%;
        height: 440px;
        /* background-color: #f7f7f7; */
    }
    
    //top details section
    .general-details{
        display: grid;
        grid-template-columns: 2fr 1fr;
        /* background-color: #f7f7f7; */
        gap: 8px;
        
    }

    //bottom details : specs

    .specific-details{
        display: grid;
        gap: 8px;
        grid-template-columns: 1fr 2fr;
        /* background-color: #f7f7f7; */
    }

    //------ GESTION d'image

    .img-container{
        width: 36vw;
        /* max-height: 200px; */
        display: flex;
        align-items: flex-start;
        justify-content: center;
        gap:5px;
    }

    .extra-imgs{
        width: 20%;
        max-height: 300px;
        display: flex;
        flex-direction: column;
        gap: 5px;
    }

    .extra-imgs img{
        width: 100%;
        height: 100px;
    }

    .principal-img-container{
        width: 75%;
        height: 442px;
        overflow:hidden ;
    }

    .principal-img-container img{
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
    }


    //Vrai

    .page-title{
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .prodetails{
        margin: 15px 50px;
        display: flex;
        gap:10px;
        object-fit: cover;
    }

    
    //Img
    .prodetails .single-pro-image{
        width: 30%;
        min-width: 250px;
        max-width: 300px;
        margin-right: 50px;
        max-height: 500px;
        
    }
    
    //col 2
    .prodetails .pro-actions{
        width: 20%;
        min-width: 300px;
    }

    .base-info{
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .article-chooser-btn{
        padding: 5px 10px;
        color: #e3e6f3;
        background-color: #088178;
        border: 1px solid #088178;
        border-radius: 5px;
        font-weight: bold;
        margin-block: 10px;
        transition: 0.3s ease;
        width: 150px;
    }
    
    .article-chooser-btn:hover{
        padding: 5px 10px;
        color: #088178;
        background-color: #e3e6f3;
        border: 1px solid #088178;
        border-radius: 5px;
        font-weight: bold;
        margin-block: 10px;
    }

    //table
    .announce{
        font-size: 14px;
    }

    .selectedConfig table{
        width: 100%;
        text-align: left;
    }

    thead{
        font-weight: bold;
        color: #3e3e3e;
    }

   .selectedConfig tbody td{
        font-weight: bold;
        color: #088178;
    }    

    //panier
    .cart-action {
        margin-top: 20px;
        display: flex;
        flex-wrap: wrap;
        gap: 15px;
    }

    .addCart-btn{
        cursor: pointer;
        width: 37px;
        border: 1px solid #088178;
        border-radius: 5px;
    }

    .similiarity-info{
        font-size: small;
        color: #088178;
    }

    //col-3
    .pro-main-details{
        display: flex;
        flex-direction: column;
        gap: 15px;
    }
`

export default StyledMainDetails