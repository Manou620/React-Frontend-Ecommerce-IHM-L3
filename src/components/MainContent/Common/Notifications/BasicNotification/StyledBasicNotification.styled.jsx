import styled from "styled-components";

const StyledBasicNotification = styled.div`
     z-index: 999;

     .container{
          padding: 10px;
          border-radius: 10px;
     }
     
     .Success {
          background-color: #a7e1a7;
     }
     .Error {
          background-color: #ffd0d0;
     }
     .Info {
          background-color: #ddd6ff;
     }

     .content-message{
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
     }

     .content-message img {
          width: 35px;
          height: 35px;
     }

     .close{
          border: 1px solid black;
          border-radius: 3px;
          background-color: #fff;
          width: 20px;
          height: 20px;
     }

`

export default StyledBasicNotification