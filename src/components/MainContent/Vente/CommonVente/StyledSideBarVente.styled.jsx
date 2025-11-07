import styled from "styled-components";
import SideBarVente from "./SideBarVente";

const StyledSideBarVente = styled(SideBarVente)`

    .floating-side-bar{
        /* width: 100%; */
        width: 146px;
        min-height: 300px;
        display: flex;
        flex-direction: column;
        gap: 50px;
        background-color: #e3e6f3;
        border-radius: 10px;
        padding: 5px;
        position: fixed;
        margin: 10px;
    }

    .vente-menu-header{
        display: flex;
        align-items: center;
        padding: 8px;
    }

    .link-container{
        display: flex;
        flex-direction: column;
        justify-content: space-around;
        padding: 8px;
        gap: 10px;
    }
`

export default StyledSideBarVente;