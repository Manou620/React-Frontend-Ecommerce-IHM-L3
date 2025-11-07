import React from 'react'
import StyledUserInfoLayout from '../Styled/StyledUserInfoLayout.styled'

function MainAchats({className}) {
  return (
    <div className={className}>
      
      <StyledUserInfoLayout>
          <div className="table-group-container">
            <div className="search-group">
              <div className="search-title">
                <span>Recherhcez vos achats</span>
                
              </div>
              <div className="search-block">
                <div className="search-attribute">
                  <label htmlFor="">Nom & description du produit</label>
                  <input type="text" />
                </div>
                <div className="search-attribute">
                  <label htmlFor="">Categorie</label>
                  <input type="text" />
                </div>
                <div className="search-attribute">
                  <label htmlFor="">Compte d&apos;achat</label>
                  <input type="text" />
                </div>
                <div className="search-attribute">
                  <div className="date-chooser">
                    <label htmlFor="">Achat du</label>
                    <input type="date" name="" id="" />
                  </div>
                  <div className="date-chooser">
                    <label htmlFor="">au</label>
                    <input type="date" name="" id="" />
                  </div>
                </div>
              </div>
              <div className="actions">
                <button className='reset-btn'>reset</button>
                <button className='submit-btn'>Lancer</button>
              </div>
            </div>
            <hr />
            <div className="table-title">
              <div>
               <span>Vos payments</span> 
                <button className='add-button'>Nouveau</button>
              </div>
              <span>5 resultats trouvés</span>
            </div>
            <div className="table-container">
              <hr />
              <table>
                <thead>
                  <tr>
                    <td>Organisation</td>
                    <td>Type de compte</td>
                    <td>Numero</td>
                    <td>Nom associé</td>
                    <td>Payment par défaut</td>
                    <td></td>
                    <td></td>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>BNI</td>
                    <td>Epargne</td>
                    <td>45153435151</td>
                    <td>Rakoto</td>
                    <td><input type="checkbox" checked/></td>
                    <td><button>retirer</button></td>
                    <td><button>Modifier</button></td>
                  </tr>
                </tbody>
              </table>
            </div>
        </div>
        <div className="summary-group-container">
          <div className="summary-title">
              Sommaire
          </div>
          <div className="summary">
            <div className="summary-block">
              <span className='attribut-name'>Nombre de payment</span>
              <span className='number-attribute-value'>5</span>
            </div>
            <hr />
            <div className="summary-block">
              <span className='attribut-name'>plus utilisé</span>
              <span className='string-attribute-value'>BNI, 134541534681354</span>
            </div>
          </div>
      
        </div>
      </StyledUserInfoLayout>
    </div>
  )
}

export default MainAchats