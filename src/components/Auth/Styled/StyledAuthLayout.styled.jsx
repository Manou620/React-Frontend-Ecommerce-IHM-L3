import styled from "styled-components";

const StyledAuthLayout = styled.div`
    
    *, *::before, *::after{
        padding: 0;
        margin: 0;
        box-sizing: border-box;
    }

    main{
        width: 100%;
        min-height: 100vh;
        overflow: hidden;
        background-color: #e3e6f3;
        //background-color: #088178;
        padding: 2rem;
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .box{
        position: relative;
        width: 100%;
        max-width: 950px;
        height:576px;
        background-color: #fff;
        border-radius: 3.3rem; 
        box-shadow: 0 40px 20px -30px rgba(0, 0, 0, 0.7);
    }

    .inner-box{
        position: absolute;
        width: calc(100% - 3.71rem);
        height: calc(100% - 3.7rem);
        /* background-color: red; */
        top: 50%;
        transform: translate(-50%, -50%);
        left: 50%;
    }

    .forms-wrap {
        position: absolute;
        height: 100%;
        width: 45%;
        top: 0;
        left: 0;
        /* background-color: green;  */
    }

    .carousel{
        position: absolute;
        height: 100%;
        width: 55%;
        left: 45%;
        top: 0;
        background-color: #fff;
        border-radius: 2rem;
    }

    //form
    form{
        max-width: 260px;
        width: 100%;
        /* background-color: red; */
        margin: auto;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: space-around;
    }

    .actual-form{
        margin-bottom: 0;
    }

    .logo{
        display: flex;
        align-items: center;
    }

    .logo img{
        width: 50px;
        margin: 0%.3rem;
    }

    .logo h4{
        font-size: 1.1rem;
        margin-top: -9px;
        letter-spacing: -0.5px;
        color: #151111;
    }

    .heading h2{
         font-size: 165%;
         font-weight:600;
         color: #151111;
    }

    .heading h6{
        color: #7d7b7b;
        font-weight: 400;
        font-size: .75rem;
        display: inline;
    }

    .toggle{
        margin-left: 10px;
        color: #088178;
        text-decoration: none;
        font-size: 0.75rem;
        font-weight: 500;
        transition: 0.3s ;
        font-weight: 600;
    }

    .toggle:hover{
        color: #8371fd;
    }

    .input-wrap{
        position: relative;
        height: 25px;
        margin-bottom: 1.7rem;
        /* background-color: silver; */
    }

    .input-wrap-login{
        position: relative;
        height: 37px;
        margin-bottom: 2rem;
    }

    .input-field{
        position: absolute;
        width: 100%;
        height: 100%;
        background: none;
        border: none;
        outline: none;
        border-bottom: 1px solid #bbb;
        padding: 0;
        font-size: 0.95rem;
        color: #151111;
        transition: 0.5s;
    }

    /* .input-error{
        border-bottom: 1px solid #ff8b8b;
    } */
    .input-field.input-error{
        border-bottom: 1px solid #ff8b8b;
    }

    label{
        position: absolute;
        left: 0;
        top: 50%;
        transform:  translateY(-50%);
        font-size: 0.95rem;
        color: #7d7b7b;
        pointer-events: none;
        transition: 0.5s;
    }

    /* .input-field.active{
        border-bottom-color: #151111;
    } */
    .active{
        border-bottom-color: #151111;
    }
   
    /* .input-field.active + label{
        font-size: 0.75rem;
        top: -3px;
    } */
    .active + label{
        font-size: 0.75rem;
        top: -3px;
    }

    .errors, .instructions{
        position: absolute;
        top: 22px;
        font-size: 70%;
    }

    .errors {
        color : red;
    }

    .instructions{
        color: #bbb;
    }

    /* .input-field.input-error.active + label{
        font-size: 0.75rem;
        top: -3px;
    } */

    .sing-btn{
        display: inline-block;
        width: 100%;
        height: 43px;
        background-color: #151111;
        color: #fff;
        border: none;
        cursor: pointer;
        border-radius: 0.8rem;
        font-size: 0.8rem;
        margin-bottom: 1rem;
        transition: 0.3s;
    }

    .sing-btn:hover{
        background-color: #6d346d;
    }

`
export default StyledAuthLayout;
