import styled from "styled-components";

const StyledUserInfoLayout = styled.div`

    display: grid ;
    grid-template-columns: 3fr 1fr;
    gap: 10px;
    
    .table-group-container, .summary-group-container{
        background-color: #fdfdfd;
        border-radius: 10px;
        padding: 10px;
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .table-title{
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .table-container table {
        text-align: center;
        width: 100%;
    }

    .table-container table thead{
        font-weight: bold;
        color: #331d2c;
    }

    //summary
    .summary{
        display: flex;
        flex-direction: column;
        gap: 10px;

    }

    .summary-title{
        display: flex;
        justify-content: center;
    }

    .summary{
        display: flex;
        justify-content: center;
    }

    .summary-block{
        display: flex;
        justify-content: space-between;
    }

    .attribut-name{
        font-size: 90%;
        font-weight: bold;
    }

    .number-attribute-value{
        font-size: 100%;
        font-weight: bold;
    }

    hr{
        width: 90%;
    }

    .add-button{
        margin-inline:20px;
    }


    
`

export default StyledUserInfoLayout