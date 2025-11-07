import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import NoImgStyledTitle from '../../../Common/NoImgStyledTitle.styled';

function MainEspaceProduits({className}) {
  return (
    <div className={className}>

        <NoImgStyledTitle>
          <h2 className='Green'>#Espace produit</h2>
          <p className='black'>Managez vos produits</p>
        </NoImgStyledTitle>
        <div className="links">
            <NavLink className={"navlink"} to={"tous"}>Tous</NavLink>
            <NavLink className={"navlink"} to={"vendu"}>Vendu</NavLink>
            <NavLink className={"navlink"} to={"stock"}>Stock</NavLink>
        </div>
        <div className="espace-produit-container">
            <Outlet></Outlet>
        </div>


        
    </div>
  )
}

export default MainEspaceProduits;