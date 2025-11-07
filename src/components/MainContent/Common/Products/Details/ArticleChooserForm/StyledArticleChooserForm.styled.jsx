import styled from "styled-components";

const StyledProductChooser = styled.div`
    
    .header{
        display: flex;
        align-items: center ;
        justify-content: space-between;
        margin-bottom: 20px;
    }

    .header span {
        font-weight: bold;
        color: #088178;
    }

    .title-group{
        margin-bottom: 15px;
    }

    //table
    .table-container table{
        text-align: left;
    }

    table td{
        padding: 5px 15px;
    }

    thead tr{
        font-weight: bold;
        color: #088178;
    }

    .image-cell{
        height: 80px;
        width: 70px;
    }
    
    .image-cell .article-image{
        width: 100%;
    }

    .choose-btn{
        width: 30px;
        height: 30px;
    }

    .close-btn{
        width: 25px;
        height: 25px;
        background-color: #fff;
        border: 1px solid #fff;
        border-radius:3px ;
        transition: 0.3s ease;
    }
    
    .close-btn:hover{
        background-color: #fdd2d2;
        border: 1px solid #ba0000;
    }

`

export default StyledProductChooser;