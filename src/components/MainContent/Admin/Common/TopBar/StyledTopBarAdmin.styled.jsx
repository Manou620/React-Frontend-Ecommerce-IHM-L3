import styled from "styled-components";

const StyledAdminTopBar = styled.div`
    .menu_icon{
    width: auto;
    height: auto;
    display: none;
    /*display: flex;*/
    justify-content: center;
    align-items: center;    
}

/* --------------- RECHeRCHE --------------- */

.search_container{
    display: flex;
    position: relative;
    align-items: center;
}

.search_icon{
    width: 18px;
    height: 18px;
    margin-right: -22px;
    z-index: 1;
}

.search_input{
    width: 100%;
    padding-left: 38px;
    border: 1px solid ;
    border-radius: 4px;
    background-color: aliceblue;
    color: darkslategray;
    height: 20px;
}

img {
    max-width: 100%;
    max-height: 100%;
}

/* --------------- MEDIA QUERIES --------------- */
@media screen and (max-width : 992px){
    .menu_icon{
        display: inline;
    }

}

@media screen and (max-width : 768px){

}

@media screen and (max-width : 567px){

}


`

export default StyledAdminTopBar