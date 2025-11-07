import styled from "styled-components";

const SyledSideBar = styled.div`
    
    .sideBar_title{
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 20px 20px 20px ;
    margin-bottom: 30px;
}

.brand_container{
    display: flex;
    align-items: center;
    justify-content: center;
}

.brand_name{
    padding-top: 15px;
    font-weight: bolder;
}

.sideBar_brand{
    width: 50px;
    height: 50px;
    margin-top: 15px;
    font-size: 30px;
    font-weight: bold;
}

.sideBar_list{
    padding: 0;
    margin-top: 15px;
    list-style-type: none;
}

.sideBar_list_item{
    padding: 20px 20px 20px 20px;
    font-size: 18px;
}

.links{
    text-decoration: none;
    color: rgb(188, 184, 244);
}

.sideBar_list_item:hover{
    background-color: rgba(255, 255, 255, 0.2);
    cursor: pointer;
}

.menuContent{
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 5px;
}

.menuContent img {
    height: 28px;
    width: 28px;
}

.menuContent .active{
    color: red;
}

/* ------- CLOSING ICON ------- */
.closing_icon{
    display: none;
}

@media screen and (max-width : 992px){
    .closing_icon{
        display: inline;
    }

    .sideBar_title{
        display: inline;
    }

}

@media screen and (max-width : 768px){
    .brand_container{
        display: block;
        align-items: center;
        justify-content: center;
    }
}

@media screen and (max-width : 567px){
    
}



`

export default SyledSideBar