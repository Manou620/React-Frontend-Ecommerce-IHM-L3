import React from 'react'
import StyledProductLayout from '../Styled/StyledProductLayout.styled'
import Img from '../../../../../assets/images/FB_IMG_16319062214366027.jpg'
import StyledSummary from '../Styled/StyledSummary.styled'

function MainVendu({className}) {
  return (
    <div className={className}>
        <StyledProductLayout>
            <div className="header">

            </div>
            <div className="container">
                <div className="search-bar">
                        <div className="search-params-group">
                            <label htmlFor="" className='search-labels'>Nom & Description</label>
                            <input type="text" />
                        </div>
                        <div className="search-params-group">
                            <label htmlFor="" className='search-labels'>Variation</label>
                            <input type="text" />
                        </div>
                        <div className="search-params-group">
                            <label htmlFor="" className='search-labels'>Acheteur</label>
                            <input type="text" />
                        </div>
                        <div className="search-params-group">
                            <label htmlFor="" className='search-labels'>Categorie</label>
                            <select name="" id="">
                                <option value="">Vetements</option>
                                <option value="">Chaussure</option>
                                <option value="">Accessoires</option>
                            </select>
                        </div>
                        <div className="search-params-group">
                            <label htmlFor="" className='search-labels'>Quantité</label>
                            <input type="number" />
                        </div>
                        <div className="search-params-group">
                            <div className="date-parameter">
                                <label htmlFor="" className='search-labels'>debut commande</label>
                                <input type="date" name="" id="" />
                            </div>
                            <div className="date-parameter">
                                <label htmlFor="" className='search-labels'>fin commande</label>
                                <input type="date" name="" id="" />
                            </div>
                        </div>
                        <div className="search-params-group">
                            <div className="date-parameter">
                                <label htmlFor="" className='search-labels'>debut livraison</label>
                                <input type="date" name="" id="" />
                            </div>
                            <div className="date-parameter">
                                <label htmlFor="" className='search-labels'>fin livraison</label>
                                <input type="date" name="" id="" />
                            </div>
                        </div>
                        <div className="search-params-group">
                            <div className="">
                                <label htmlFor="" className='search-labels'>Note</label>
                            </div>
                            <div className="note-range-container">
                                <label htmlFor="note-range-labels">de</label>
                                <input type="number" name="" id=""placeholder='nom & description du produit'/>
                                <label htmlFor="note-range-labels">à</label>
                                <input type="number" name="" id=""placeholder='nom & description du produit'/>
                            </div>
                        </div>
                </div>
                <div className="summary-container sub-container">
                    <StyledSummary>
                        <h4>Details des produits Vendus</h4>
                        <div className="infos"></div>
                    </StyledSummary>
                </div>
                <div className="table-group-container sub-container">
                    <div className="table-labels">
                        <span>Liste des produits Vendu</span>
                        <span>45 resultats trouves</span>
                    </div>
                    <hr />
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <td>Image </td>
                                    <td>Description</td>
                                    <td>Variation</td>
                                    <td>Quantite</td>
                                    <td>Date commané</td>
                                    <td>Date livré</td>
                                    <td>Acheteur</td>
                                    <td>Prix TTC</td>
                                    <td>Note</td>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className='img-case'>
                                        <div className="image-container">
                                            <img src={Img} alt="" />
                                        </div>
                                    </td>
                                    <td></td>
                                    <td></td>
                                    <td></td>
                                    <td></td>
                                    <td></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </StyledProductLayout>
    </div>
  )
}

export default MainVendu