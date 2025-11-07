import styled from "styled-components";

const StyledSummaryInfo = styled.div`
    
    display: flex;
    justify-content: space-between;
    padding-inline: 10px;
    padding-block: 7px;

    .attribute{
        font-weight:bold;
        font-size: small;
        opacity: 0.7;
    }

    .number-value{
        font-weight: bolder;
    }

    .text-value{
        font-weight:bold;
        font-size: small;
        opacity: 0.9;
    }
    

`

export default StyledSummaryInfo;