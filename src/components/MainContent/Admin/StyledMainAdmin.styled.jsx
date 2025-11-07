import styled from "styled-components";

const StyledMainAdmin = styled.div`
    
    /* --------------- COLORS --------------- */
.text-secondary{
    color: rgb(70, 71, 81);
}

.text-blue{
    color:rgb(20, 38, 154);
}

.background-blue{
    background-color: rgb(20, 38, 154);
}

.text-red{
    color: rgb(213, 0, 0);
}

.background-red{
    background-color: rgb(213, 0, 0);
}

.text-green{
    color: rgb(46, 125, 50);
}

.background-green{
    background-color: rgb(46, 125, 50);
}

.text-orange{
    color: rgb(255, 111, 0);
}

.background-orange{
    background-color:rgb(255, 111, 0);
}
/* --------------- END-COLORS --------------- */



/* --------------- GRID --------------- */
.grid-container{
    display: grid;
    grid-template-columns: 200px 1fr 1fr 1fr;
    grid-template-rows: 0.2fr 3fr;
    grid-template-areas: 
    "sidebar header header header"
    "sidebar main main main";
    height: 100vh;
}
/* --------------- END-GRID --------------- */

/* --------------- HEADER --------------- */
.header{
    grid-area: header ;
    height: 70px;
    /* flexbox */
    display: flex;
    align-items: center;
    justify-content: space-between;

    padding: 0 30px 0 30px;
    box-shadow: 0 6px 7px -4px rgba(0, 0, 0, 0.2);
}
/* --------------- END-HEADER --------------- */

/* --------------- SIDEBAR --------------- */
#sidebar{
    grid-area: sidebar;
    height: 100%;
    background-color: rgb(0, 7, 91);
    color: rgb(255, 255, 255);
    overflow-y: auto ;
    transition: all 0.5s;
    -webkit-transition: all 0.5s;
}

.sidebar-responsive{
    display: inline !important;
    position: absolute;
}
/* --------------- END-SIDEBAR --------------- */

/* --------------- MAIN --------------- */
.main-container{
    grid-area: main;
    overflow-y: auto ;
    padding: 0px 20px;
}
/* --------------- END-MAIN --------------- */

/* --------------- MEDIA QUERIES --------------- */
@media screen and (max-width : 992px){
    .grid-container{
        grid-template-columns: 1fr;
        grid-template-rows: 0.2fr 3fr;
        grid-template-areas: 
            "header"
            "main"
        ;
    }

    #sidebar {
        display: none;
    }

    .sidebar-responsive{
        display:unset;
        position: absolute;
    }

}

@media screen and (max-width : 768px){
    
}

@media screen and (max-width : 567px){

}




    `

export default StyledMainAdmin;


/* display: flex;
flex-direction: column;
gap: 10px;
padding: 10px;

.infos-container{
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
}

.card{
    background-color: aliceblue;
    border-radius: 10px;
    padding: 10px;
} */