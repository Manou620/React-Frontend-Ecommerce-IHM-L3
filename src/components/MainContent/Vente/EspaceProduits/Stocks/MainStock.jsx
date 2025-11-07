import React from 'react'
import StyledSummary from '../Styled/StyledSummary.styled'
import StyledProductLayout from '../Styled/StyledProductLayout.styled'
import Img from '../../../../../assets/images/FB_IMG_16355429210311223.jpg'

function MainStock({className}) {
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
                            <label htmlFor="" className='search-labels'>Categorie</label>
                            <select name="" id="">
                                <option value="">Vetements</option>
                                <option value="">Chaussure</option>
                                <option value="">Accessoires</option>
                            </select>
                        </div>
                </div>
                <div className="summary-container sub-container">
                    <StyledSummary>
                        <h4>Details des produits en stock</h4>
                        <div className="infos"></div>
                    </StyledSummary>
                </div>
                <div className="table-group-container sub-container">
                    <div className="table-labels">
                        <span>Liste des produits en stock</span>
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
                                    <td>Date de mise en vente</td>
                                    <td>Prix (HT)</td>
                                    <td></td>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className='img-case'>
                                        <div className="image-container">
                                            <img src={Img} alt="" />
                                        </div>
                                    </td>
                                    <td>ghmhj</td>
                                    <td>vbnv</td>
                                    <td>45</td>
                                    <td>fdjh nhnd n </td>
                                    <td>4545</td>
                                    <td><button>Retirer</button></td>
                                </tr>
                                <tr>
                                    <td className='img-case'>
                                        <div className="image-container">
                                            <img src={Img} alt="" />
                                        </div>
                                    </td>
                                    <td>ghmhj</td>
                                    <td>vbnv</td>
                                    <td>45</td>
                                    <td>fdjh nhnd n </td>
                                    <td>4545</td>
                                    <td><button>Retirer</button></td>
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

export default MainStock