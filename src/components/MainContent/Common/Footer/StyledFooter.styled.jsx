import styled from "styled-components";

const StyledFooter = styled.div`
    
    padding: 40px 80px;
    background-color: #e3e6f3;

    .col-container{
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;      
    }

    .col{
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        margin-bottom: 20px;
    }

    .col .logo{
        margin: 30px;
    }

    .follow{
        margin-top: 10px;
    }
    
    .follow img{
        margin-right: 4px;
        cursor: pointer;
        transition: 0.3s ease;
    }

    .col h3 {
        font-size: 14px;
        padding-bottom: 20px;
    }
    
    .col p {
        font-size: 13px;
        margin: 0 0 8px 0;
    }
    
    .col p {
        font-size: 13px;
        margin: 0 0 8px 0;
    }

    .col .link{
        font-size: 13px;
        text-decoration: none;
        color: #222;
        margin-bottom: 10px;
        transition: 0.3s ease;
    }

    .icon img{
        width: 48px;
    }

    .col .link:hover {
        color: #088;
    }

    .follow img:hover{
        background-color: #f5f5f5;
        border-radius: 5px;
    }

    .copyrigth{
        display: flex;
        align-items: center;
        justify-content: center;
    }

`

export default StyledFooter