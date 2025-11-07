import styled from "styled-components";
import { motion } from "framer-motion";

const StyledModalOverlay = styled(motion.div)`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 999;
    /* padding-block: 50px; */
    overflow: auto;

`

const StyledClearModalOverlay = styled(motion.div)`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.0);
    display: flex;
    justify-content: flex-end;
    align-items: flex-start;
    z-index: 999;
    padding-block: 50px; 
    padding-right: 50px;
    //padding-inline: 50px;
    overflow: auto;

`

const StyledModalContent = styled(motion.div)`
    background-color: #fff;
    padding: 20px;
    border-radius: 8px;
    max-width: 1200px;
    /* max-height: 550px; */
`

const StyledClearModalContent = styled(motion.div)`
    background-color: #fff;
    padding: 20px;
    border-radius: 8px;
    max-width: 1200px;
    /* max-height: 550px; */
    margin-right: 50px;
`

const StyledLogoutModalContent = styled(motion.div)`
    background-color: #fff;
    padding: 20px;
    border-radius: 8px;
`
const StyledModalContainer = styled(motion.div)`
    background-color: #fff;
    padding: 20px;
    border-radius: 8px;

    .button-container{
        padding: 10px;
        display: flex;
        align-items: center;
        gap: 20px;
        justify-content: center;
    }
`

export {
    StyledModalOverlay, 
    StyledModalContent, 
    StyledLogoutModalContent,
    StyledClearModalOverlay,
    StyledClearModalContent,
    StyledModalContainer
};