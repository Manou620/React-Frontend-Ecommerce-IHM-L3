import styled from "styled-components";
import EspaceVente from "./EspaceVente";

const StyledEspaceVente = styled(EspaceVente)`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 10px;

    .Espace-vente-Container{
    }

    .order-list{
        gap: 20px;
        display: flex;
        flex-direction: column;
        margin-bottom: 100px;
    }

    //table
    .table-container{
        
    }

    .table-container table{
        width: 100%;
        text-align: left;
    }

    .table-container table tbody{
        max-height: 700px;
        overflow: scroll;
    }
    
    .table-container thead td{
        font-size: 90%;
        font-weight: bold;
        color: #088178;
        text-align: left;
    }

    //summary
    hr{
        width: 80%;
    }

    .SellingSummary-container{
        display: flex;
        flex-direction: column;
        background-color: #f9f9f9;
        width: 100%;
    }

    //bar de reherche
    .search-bar{
        background-color: #e3e6f3;
        border-radius: 10px;
        /* margin-top: 20px; */
        //margin-right: 10px;
    }

    .result-labels{
        display: flex;
        justify-content: space-between;
        padding-inline: 100px;
        font-weight: bold;
    }

    .params-block{
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        padding: 5px;
        gap: 10px;
    }

    .base-search-parameter{
        display: flex;
        flex-direction: column;
        padding-inline: 10px;
        gap: 3px;
    }

    .search-action-block{
        display: flex;
        align-items: center;
        justify-content: center;
        padding-block: 10px;
        padding-inline: 20px;
        gap: 25px;
    }

    .date-parameter{
        display: flex;
        justify-content: space-between;
    }

    .note-range-container{
        display: flex;
        gap: 5px;

    }

    .note-range-container input{
       width: 35px;
    }

    .search-labels{
        font-size: 90%;
        font-weight: bold;
        color: #331d2c;
    }

    .search-title{
        font-weight: bold;
        text-align: center;
        padding: 5px;
        color: #088178;
    }

    .search-action{
        background-color: #088178;
        width: 40px;
        height: 40px;
        padding: 7px;
        border: 1px solid #088178;
        border-radius: 5px;
        transition: 0.3s ease;
    }
    .search-action:hover{
        background-color: #022523;
    }
`

export default StyledEspaceVente;