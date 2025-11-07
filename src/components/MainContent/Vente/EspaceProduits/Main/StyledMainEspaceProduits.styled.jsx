import styled from "styled-components";
import MainEspaceProduits from "./MainEspaceProduits";


const StyledMainEspaceProduct = styled(MainEspaceProduits)`
    padding-right: 10px;
    display: flex;
    flex-direction: column;

    .links{
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .links .navlink{
        text-decoration: none;
        margin: 10px;
        //background-color: #f9f9f9;
        border-bottom: 2px solid #f9f9f9;
        color: #088178;
        transition: 0.3s ease;
    }
    .links .navlink:hover{
        //background-color: #f9f9f9;
        border-bottom: 2px solid #088178;
    }

    .links .active{
        //background-color: #e3e6f3;
        border-bottom: 2px solid #088178;
    }

    .espace-produit-container{
        background-color: #f9f9f9;
        border-radius: 10px;
        top: -1px;
        padding: 10px;
        margin-bottom: 100px;
    }

`

export default StyledMainEspaceProduct;