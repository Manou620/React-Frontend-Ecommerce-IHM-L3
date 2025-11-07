
//composants
import StyledSummaryInfo from '../../Cart/Summary/StyledSummaryInfo.styled'
import NoImgStyledTitle from '../../Common/NoImgStyledTitle.styled'

//icon
import SearchIcon from '../../../../assets/icons/menu/search_48pxwhite.png'
import ResetIcon from '../../../../assets/icons/menu/reset_52px.png'

function EspaceVente({className}) {
  return (
    <div className={className}>
            <div className="order-list">
                <NoImgStyledTitle>
                        <h2 className='Green'>#Espace Vente</h2>
                        <p className='black'>Decouvrez les retours de vos activites</p>
                </NoImgStyledTitle>
                <div className="search-bar">
                    <div className="search-title">Specifiez vos recherches</div>
                    <div className="params-block">
                        <div className="base-search-parameter">
                            <label htmlFor="" className='search-labels'>Nom & Description</label>
                            <input type="text" name="" id=""placeholder='nom & description du produit'/>
                        </div>
                        <div className="base-search-parameter">
                            <label htmlFor="" className='search-labels'>Categorie</label>
                            <select name="" id="">
                                <option value="">cat 1</option>
                                <option value="">cat 1</option>
                                <option value="">cat 1</option>
                            </select>
                        </div>
                        <div className="base-search-parameter">
                            <div className="date-parameter">
                                <label htmlFor="" className='search-labels'>debut</label>
                                <input type="date" name="" id="" />
                            </div>
                            <div className="date-parameter">
                                <label htmlFor="" className='search-labels'>fin</label>
                                <input type="date" name="" id="" />
                            </div>
                        </div>
                        <div className="base-search-parameter">
                            <label htmlFor="" className='search-labels'>Etat du livraison</label>
                            <select name="" id="">
                                <option value="">Livre</option>
                                <option value="">en cours de livraison</option>
                            </select>
                        </div>
                        <div className="base-search-parameter">
                            <label htmlFor="" className='search-labels'>Etat du commande</label>
                            <select name="" id="">
                                <option value="">gele</option>
                                <option value="">annulée</option>
                            </select>
                        </div>
                        <div className="base-search-parameter">
                            <label htmlFor="" className='search-labels'>Acheteur</label>
                            <input type="text" name="" id=""placeholder='nom & description du produit'/>
                        </div>
                        <div className="base-search-parameter">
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
                    <div className="search-action-block">
                        <button className='search-action'>
                            <img src={ResetIcon} alt="Reinitialiser" />
                        </button>
                        <button className='search-action'>
                            <img src={SearchIcon} alt="Rechercher" />
                        </button>
                    </div>
                </div>
                <div className="result-labels">
                    <span>Vos commandes destinées</span>
                    <span>234 commandes trouvés</span>
                </div>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <td>PRODUITS</td>
                                <td>VARIATIONS</td>
                                <td>QTE</td>
                                <td>DATE</td>
                                <td>LIVRAISON</td>
                                <td>LIEUX</td>
                                <td>ETAT</td>
                                <td>ACHETEUR</td>
                                <td>NOTE</td>
                                <td>Action</td>
                            </tr>  
                        </thead>
                        <tbody>
                            <tr>
                                <td>ASOS Jacket</td>
                                <td>Noir</td>
                                <td>3</td>
                                <td>03 Avril 2024</td>
                                <td>Pas encore</td>
                                <td>Ambositra, Madagascar</td>
                                <td>gélé</td>
                                <td>0343880165</td>
                                <td>O</td>
                                <td><button>Degeler</button></td>
                            </tr>
                            <tr>
                                <td>Air Force One</td>
                                <td>bleu-Cuir-pt42</td>
                                <td>1</td>
                                <td>03 Avril 2024</td>
                                <td>Pas encore</td>
                                <td>Ambositra, Madagascar</td>
                                <td>en cours</td>
                                <td>0343880165</td>
                                <td>O</td>
                                <td><button>Geler</button></td>
                            </tr>
                            <tr>
                                <td>Sport Panth</td>
                                <td>rouge-XL</td>
                                <td>1</td>
                                <td>03 Avril 2024</td>
                                <td>05 Avril 2024</td>
                                <td>Ambositra, Madagascar</td>
                                <td>réglé</td>
                                <td>0343880165</td>
                                <td>4/5</td>
                                <td><button>Geler</button></td>
                            </tr>
                            <tr>
                                <td>Air Force One</td>
                                <td>bleu-Cuir-pt42</td>
                                <td>1</td>
                                <td>03 Avril 2024</td>
                                <td>Pas encore</td>
                                <td>Ambositra, Madagascar</td>
                                <td>en cours</td>
                                <td>0343880165</td>
                                <td>O</td>
                                <td><button>Geler</button></td>
                            </tr>
                            <tr>
                                <td>Sport Panth</td>
                                <td>rouge-XL</td>
                                <td>1</td>
                                <td>03 Avril 2024</td>
                                <td>05 Avril 2024</td>
                                <td>Ambositra, Madagascar</td>
                                <td>réglé</td>
                                <td>0343880165</td>
                                <td>4/5</td>
                                <td><button>Geler</button></td>
                            </tr>
                            <tr>
                                <td>ASOS Jacket</td>
                                <td>Noir</td>
                                <td>3</td>
                                <td>03 Avril 2024</td>
                                <td>Pas encore</td>
                                <td>Ambositra, Madagascar</td>
                                <td>gélé</td>
                                <td>0343880165</td>
                                <td>O</td>
                                <td><button>Degeler</button></td>
                            </tr>
                           
                        </tbody>
                    </table>
                </div>
            </div>
            {/* <div className="SellingSummary-container">
                <span>Sommaire</span>
                <div className="selling-summary-content">
                    <div className="infos">
                        <StyledSummaryInfo>
                            <span className='attribute'>Total commandes</span>
                            <span className='number-value'>145</span>
                        </StyledSummaryInfo>
                        <hr />
                        <StyledSummaryInfo>
                            <span className='attribute'>Produits commandés</span>
                            <span className='number-value'>201</span>
                        </StyledSummaryInfo>
                        <hr />
                        <StyledSummaryInfo>
                            <span className='attribute'>Répartition des catégories</span>
                            <span className='number-value'>23</span>
                        </StyledSummaryInfo>
                        <hr />
                        <StyledSummaryInfo>
                            <span className='attribute'>Commande Livrées</span>
                            <span className='number-value'>138</span>
                        </StyledSummaryInfo>
                        <hr />
                        <StyledSummaryInfo>
                            <span className='attribute'>Commande en cours de livraison</span>
                            <span className='number-value'>2</span>
                        </StyledSummaryInfo>
                        <hr />
                        <StyledSummaryInfo>
                            <span className='attribute'>Commande Géllées</span>
                            <span className='number-value'>5</span>
                        </StyledSummaryInfo>
                        <hr />
                        <StyledSummaryInfo>
                            <span className='attribute'>Argent géneré</span>
                            <span className='number-value'>$ 6 000 000</span>
                        </StyledSummaryInfo>
                        <hr />
                        <StyledSummaryInfo>
                            <span className='attribute'>Frais retiré </span>
                            <span className='number-value'>$ 400 000</span>
                        </StyledSummaryInfo>
                        <hr />
                        <StyledSummaryInfo>
                            <span className='attribute'>Note Global </span>
                            <span className='number-value'>4.56/5</span>
                        </StyledSummaryInfo>
                    </div>
                </div>
            </div> */}
    </div>
  )
}

export default EspaceVente