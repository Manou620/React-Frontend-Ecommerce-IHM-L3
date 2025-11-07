import styled from "styled-components";

const StyledTopBar = styled.div`

    #header{
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 80px;
        background: #e3e6f3;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.06);
        z-index: 999;
        
    }

    #navbar {
        display: flex;
        align-items: center;
        justify-content: center;
    }

    #navbar li {
        list-style: none;
        padding: 0 20px;
        position: relative;
    }

    #navbar li .nav_link {
        text-decoration: none;
        font-size: 16px;
        font-weight: 600;
        color: #1a1a1a;
        transition: 0.3s ease ;
    }
    
    #navbar li .menu-icon{
        display: block;
        width: 35px;
        transition: 0.3s ease ;
    }
    
    #navbar li .menu-icon:hover{
        background-color: #f5f5f5;
        border-radius: 5px;
    }
    
    #navbar li .nav_link:hover,  
    #navbar li .active{
        color: #088178;;
    }
    
    #navbar li .active::after,
    #navbar li .nav_link:hover::after{
        content: "";
        width: 30%;
        height: 2px;
        background: #088178;
        position: absolute;
        bottom: -4px;
        left: 20px;
    }



`

export default StyledTopBar;