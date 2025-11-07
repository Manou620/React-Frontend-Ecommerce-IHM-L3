import styled from "styled-components";
import TousLesProduits from "./TousLesProduits";

const StyledTousLesProduits = styled(TousLesProduits)`

    td{
        padding: 10px;
    }

    thead tr{
        font-weight: bold;
    }

    .title{
        font-weight: 600;
    }

    .article-link{
        text-decoration: none;
        /* border: 1px solid blueviolet;
        border-radius: 5px; */
    }

    .header{
        display: flex;
        align-items: center;
        justify-content: space-between;
    }

    td .article-img{
        width: 100px;
        max-width: 120px;
    }

`

export default StyledTousLesProduits