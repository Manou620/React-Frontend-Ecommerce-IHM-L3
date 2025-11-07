import styled from "styled-components";

const StyledCUProductForm = styled.div`
     display: flex;
     flex-direction: column;
     width: 100%;
     height: 100%;


    .form-container{
        display: flex;
        gap: 10px;
        
    }

    .form-wrap{
        display: flex;
        gap: 20px;
        align-items: flex-start;
        justify-content: space-around;
        flex-wrap: wrap;
    }

    .form-group{
        width: 30%;
        min-width: 250px;
    }

    .textfield{
        height: 40px;
    }

    .input-group {
        display: flex;
        flex-direction: column;
        width: 100%;
    }

    .input-group label{
        font-weight: 600;
    }
    
    .input-group input,  .input-group select{
        border: 1px solid #088178;
        padding: 5px 10px;
        border-radius: 5px;
    }

    .button-container{
        margin-top: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 20px;
    }

`

export default StyledCUProductForm;