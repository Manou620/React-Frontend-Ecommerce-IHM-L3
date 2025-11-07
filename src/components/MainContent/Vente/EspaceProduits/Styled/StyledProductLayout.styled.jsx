import styled from "styled-components";

const StyledProductLayout = styled.div`
    
    .container{
        display: grid;
        grid-template-columns: 7fr 3fr;
        gap: 10px;
    }

    //search
    .search-bar{
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 5px;
        padding: 5px;
    }

    .search-params-group{
        display: flex;
        flex-direction: column;
        padding-inline: 10px;
        gap: 3px;
    }

    .date-parameter{
        display: flex;
        justify-content: space-between;
    }

    .note-range-container{
        display: flex;
        gap: 5px;

    }

    .note-range-container input{
       width: 35px;
    }

    .search-labels{
        font-size: 90%;
        font-weight: bold;
        color: #331d2c;
    }

    //table
    .table-labels{
        display: flex;
        justify-content: space-between;
        font-size: 90%;
        font-weight: bold;
    }

    .table-group-container{
        padding: 10px;
        border-radius: 10px;
        background-color: #fdfdfd;
    }

    .table-container{
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    }

    .table-container table{
        text-align: center;
        width: 100%;
    }

    .image-container{
        display: flex;
        justify-content: center;
        width: 100px;
    }

    .img-case{
        display: flex;
        justify-content: center;
    }

    .table-container thead{
        font-size: 90%;
        font-weight: bold;
    }

    tbody tr{
        margin-block: 5px;
    }



`

export default StyledProductLayout