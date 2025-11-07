import styled from "styled-components";

const StyledFilterBar = styled.div`
    display: flex;
    //grid-template-columns: repeat(6, 3fr);
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 10px;
    margin-inline: 10px;
    background-color: #e3e6f3;
    border-radius: 10px;
    margin-top: 15px;

    .text-input{
        //display: flex;
        //align-items: center;
        //justify-content: center;
        width: 20%;
        max-width: 250px;
        position: relative;
    }

    .text-input input{
        width: 100%;
        height: 13px;
        padding: 10px 10px 10px 10px;
        border: 1px solid #088178;
        border-radius: 5px;
        color: #035953;
        font-size: 15px;
    }

    .search-icon{
        position: absolute;
        top: 50%;
        right: -18px;
        transform: translateY(-50%);
        //font-size: 20px;
        //pointer-events: none;
        height: 28px;
        cursor: pointer;
        transition: 0.3s ease;
    }

    .search-icon:hover{
        background-color: #e3e6f3;
        border-radius: 4px;
    }

    .filter-container{
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
    }

    .filter-group{
        display: flex;
        flex-direction: column;
        gap: 2px;
        padding-inline: 20px;
    }

    .filter-group label, .filter-group select{
        font-size: 80%;
    }

    .filter-group label{
        color: #088178;
        font-weight: bolder;
    }

    .filter-group select{
        letter-spacing: 2px;
        padding-inline: 5px;
    }

    .filter-group select, .filter-group input{
        height: 25px;
        border: 1px solid #088178;
        border-radius: 5px;
    }

    .filter-group select option{
        letter-spacing: 2px;
        font-weight: 500;
        
    }
`

export default StyledFilterBar;