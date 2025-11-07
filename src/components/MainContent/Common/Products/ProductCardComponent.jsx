import React from 'react'
import { NavLink } from 'react-router-dom'
import DetailsImg from '../../../../assets/icons/menu/more_60px.png'

//components

function ProductCardComponent({className, data}) {
  return (
    <div className={className}>
        <img className="card-img" src={'http://localhost:5000/images/product_image/' + data.IMAGE} alt="sary" />
        <div className="description">
          <span>{data.MARQUE}</span>
          <h4>{data.NOM_PRODUIT}</h4>
          <h6>{data.NOM_CATEGORIE}</h6>
          <p>{data.DESCRIPTION_PRODUIT}</p>
        </div>
        <NavLink to={"/details/" + data.ID_PRODUIT + "/" + data.ID_CATEGORIE}>
          <img className='details-image' src={DetailsImg} alt="Détails" />
        </NavLink>
    </div>
  )
}

export default ProductCardComponent