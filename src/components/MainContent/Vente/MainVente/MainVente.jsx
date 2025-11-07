import React from 'react'
import StyledSideBarVente from '../CommonVente/StyledSideBarVente.styled'
import { NavLink, Outlet } from 'react-router-dom'
import StyledPathShower from '../../Common/PathShower.styled'

function MainVente({className}) {
  return (
    <div className={className}>
        <StyledPathShower>
            <NavLink className={"links"} to={"/"}>Acceuil</NavLink> &gt;
            <NavLink className={"links"} to={"/vendre"}>Vendre</NavLink> &gt;
            <NavLink className={"links"} to={""}>Guideline</NavLink>
        </StyledPathShower>
        <div className="main-vente-container">
            <StyledSideBarVente></StyledSideBarVente>
            <div  className='main-content'>
              <Outlet/>
            </div>
        </div>
    </div>
  )
}

export default MainVente