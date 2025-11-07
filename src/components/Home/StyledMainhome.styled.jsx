import styled from "styled-components";

const StyledMainHome = styled.div`

    #hero {
        background-color: #e3e6f3;
        height: 50vh;
        padding: 0 80px;
        justify-content: center;
        display: flex;
        flex-direction: column;
    }

    #hero h1 {
        padding-bottom: 15px;
    }
    
    #hero h2 {
        color: #088178;
    }

    #hero button{
        background-color: #f5f5f5;;
        color: #088178;
        width: 180px;
        padding-inline: 14px;
        padding-block: 7px;
        border-radius: 7px;
        border: 1px solid #088178;
        font-size: 14px;
        font-weight: bold;
        transition: 0.4s ease;
    }

    #hero button:hover{
        background-color: #088178;
        color: #fff;
        border: 1px solid #088178;
    }


    /* FEATURES */

    #feature{
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
    }

    #feature .fe-box{
        width: 180px;
        text-align: center;
        padding: 25px 25px;
        box-shadow: 20px 20px 34px rgba(0, 0, 0, 0.05);
        border: 1px solid #cce7d0;
        border-radius: 4px;
        margin:10px 15px; 
        transition: 0.3s ease;
        cursor: pointer;
    }

    #feature .fe-box:hover{
        box-shadow: 10px 10px 54px rgba(70, 62, 221, 0.1);
    }

    #feature .fe-box img{
        width: 100%;
        /* margin-bottom: 10px; */
    }

    #feature .fe-box h6{
        display: inline-block;
        padding: 9px 8px 6px 8px;
        line-height: 1;
        border-radius: 4px;
        color: #088178;
    }

    #feature .fe-box:nth-child(1) h6{
        background-color: #fddde4;
    }
    #feature .fe-box:nth-child(2) h6{
        background-color: #cdebbc;
    }
    #feature .fe-box:nth-child(3) h6{
        background-color: #cdd4f8;
    }
    #feature .fe-box:nth-child(4) h6{
        background-color: #f6dbf6;
    }

    //produits
    #product1{
        text-align: center;
    }

    #product1 .pro-container{
        display: flex;
        justify-content: space-between;
        padding-top: 20px ;
        flex-wrap: wrap;
    }

    #product1 .pro{
        width: 15%;
        min-width: 150px;
        padding: 10px 12px;
        border: 1px solid #cce7d0;
        border-radius: 15px;
        cursor: pointer;
        box-shadow: 20px 20px 30px rgba(0, 0, 0, 0.02);
        margin: 15px 0;
        transition: 0.3s ease;
    }

    #product1 .pro:hover{
        box-shadow: 20px 20px 30px rgba(0, 0, 0, 0.06);
    }

    #product1 .pro .pro-image {
        width: 100%;
        border-radius: 10px;
    }

    .details-image{
        width:30px;
        line-height: 40px;
        border-radius: 50px;
        background-color: #e8f6ea;
        border: 1px solid #cce7d0;
    }

    #product1 .pro .description{
        text-align: start;
        padding: 10px 0;
    }

    #product1 .pro .description span,
    #product1 .pro .description p{
        color: #606063;
        font-size: 12px;
    }

    @media (max-width:799px) {
        #hero{
            height: 70vh;
            padding: 0 80px;
            background-position: top 30%;
        }

        #feature{
            justify-content: center;
        }
        
        #feature .fe-box{
            margin: 15px 15px;
        }

        #product1 .pro-container{
            justify-content: center;
        }
        
        #product1 .pro{
            margin: 15px;
        }
    }


`

export default StyledMainHome