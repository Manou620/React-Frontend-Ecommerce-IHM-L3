import React from 'react'
import { NavLink } from 'react-router-dom'

function SideBarVente({className}) {
  return (
    <div className={className}>
        <div className="floating-side-bar">
            <div className="vente-menu-header">
                <span>Espace vente</span>
            </div>
            <div className="link-container">
                <NavLink className="links" to={""}>Ventes</NavLink>
                <NavLink className="links" to={"tout-produit/tous"}>Produits</NavLink>
            </div>
        </div>
    </div>
  )
}

export default SideBarVente