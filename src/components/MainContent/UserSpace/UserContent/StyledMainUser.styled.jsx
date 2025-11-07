import styled from "styled-components";
import MainUser from "./MainUser";

const StyledMainUser = styled(MainUser)`

    display: flex;
    flex-direction: column;
    pad: 10px;
    gap: 10px;
    background-color: #fdfdfd;

    .main-user-container{
        display: flex;
        flex-direction: column;
        gap: 10px;
        background-color: #fdfdfd;
        padding: 10px;
        margin-inline: 10px;
        margin-bottom: 10px;
        border-radius: 10px;
    }

    .nested-links-group{
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 20px;
    }

    .nested-links-group .active{
        background-color: silver;
    }
    

    .outlet{
        background-color: silver;
        border-radius: 10px;
        padding: 10px;
    }
    
`

export default StyledMainUser;