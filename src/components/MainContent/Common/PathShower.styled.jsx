import styled from 'styled-components'

const StyledPathShower = styled.div`
    /* width : 100%; */
    background-color: #e3e6f3;
    height : 30px;
    display : flex;
    gap: 10px;
    font-weight: bolder;
    color:#331d2c ;
    padding-inline: 10px;

    .links {
        color : black;
        text-decoration: none;
    }
    .links.active {
        color : #088178;
    }

`
export default StyledPathShower;