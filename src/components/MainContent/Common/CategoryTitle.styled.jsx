import styled from "styled-components";

const StyledTitle = styled.div`

    /* display: flex;
    gap: 5px;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin: 0;
    padding-top: 5px;
    height: 45px;

    h2{
        font-weight: 600;
        margin: 0;
    }

    .descripion{
        text-align: center;
        font-size: small;
        font-weight: 600;
        max-width: 900px;
    }

    hr{
        width: 90%;
        font-size: 1px;
        color: aliceblue;
    } */

    position: relative;
    width: 100%;
    height: 25vh;

    h2{

    }

    img{
        width: 100%;
        height: 100%;
        object-fit: cover;
        position: absolute;
        top: 0;
        left: 0;
        z-index: 0;
        
    }

    .dark-ovarlay{
        width: 100%;
        height: 100%;
        position: absolute;
        top: 0;
        left: 0;
        background-color: rgba(0, 0, 0, 0.2);
        z-index: 1;
    }

    .centered-text{
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        color: #f5f5f5;
        text-align: center;
        z-index: 2;
        font-size: 20px;
    }

    

    
    
`

export default StyledTitle;