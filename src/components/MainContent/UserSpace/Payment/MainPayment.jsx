import React from 'react'
import StyledUserInfoLayout from '../Styled/StyledUserInfoLayout.styled'

function MainPayment({className}) {
  return (
    <div className={className}>
      <StyledUserInfoLayout>
        <div className="table-group-container">
            <div className="table-title">
              <div>
               <span>Vos payments</span> 
                <button className='add-button'>Nouveau</button>
              </div>
              <div className="">
                <input type="text" placeholder='rechercher' />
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
              <span className='number-attribute-value'>2</span>
            </div>
            <hr />
            <div className="summary-block">
              <span className='attribut-name'>plus utilisé</span>
              <span className='string-attribute-value'>Aucun</span>
            </div>
          </div>
        </div>
      </StyledUserInfoLayout>
    </div>
  )
}

export default MainPayment