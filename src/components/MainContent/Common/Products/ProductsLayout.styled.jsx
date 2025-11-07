import styled from "styled-components";

const StyledProductLayout  = styled.div`
    padding-inline: 15px;
    padding-block: 5px;
    display: block;

    .paginator{
        display: flex;
        justify-content: space-between;
        margin-block: 10px;
    }

    .result-container{
        display: flex;
        justify-content: space-between;
        padding-top: 20px ;
        flex-wrap: wrap;
    }
`

export default StyledProductLayout;