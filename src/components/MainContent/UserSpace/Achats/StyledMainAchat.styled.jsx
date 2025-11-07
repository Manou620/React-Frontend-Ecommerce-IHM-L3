import styled from "styled-components";
import MainAchats from "./MainAchats";

const StyledMainAchats = styled(MainAchats)`
    
    display: flex;
    flex-direction: column;
    gap: 10px;

    .search-group{
        display: flex;
        flex-direction: column;
        gap : 10px;
    }
    
    .search-block{
       background-color: #fdfdfd; 
       display: grid;
       gap: 10px;
       grid-template-columns: repeat(3, 1fr);
    }

    .search-title{
        display: flex;
        justify-content: center;
    }

    .search-attribute{
        display: flex;
        flex-direction: column;
        gap:5px;
        padding-inline: 20px;
        margin-block: 10px;
    }

    .search-attribute label{
        font-size: 90%;
        font-weight: bold;
        color: #331d2c;
    }

    .actions{
        display: flex ;
        align-items: center;
        justify-content: space-between;
        padding-inline: 50px;
    }

    .date-chooser{
        display: flex;
        gap: 10px;
        justify-content: space-between;
    }

    .date-chooser input{
        width: 60%;
    }
    
    
`

export default StyledMainAchats;