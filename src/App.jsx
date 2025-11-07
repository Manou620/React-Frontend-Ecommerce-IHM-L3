 import { RouterProvider, createBrowserRouter, Navigate} from 'react-router-dom'
import MainContent from './components/MainContent/MainContent'
// import './App.css'

//Composants
import MainHome from './components/Home/MainHome'
import MainVetement from './components/MainContent/Vetements/MainVetement'
import StyledMainDetails from './components/MainContent/Common/Products/Details/MainDetails.styled'
import StyledMainCart from './components/MainContent/Cart/StyledMainCart.styled'
//vente
import StyledMainVente from './components/MainContent/Vente/MainVente/StyledMainVente.styled'
import StyledMainGuidelines from './components/MainContent/Vente/GuideLine/StyledMainGuideline.styled'
import StyledEspaceVente from './components/MainContent/Vente/EspaceVente/StyledEspaceVente.styled'
import StyledMainUser from './components/MainContent/UserSpace/UserContent/StyledMainUser.styled'
//produit
import StyledMainEspaceProduct from './components/MainContent/Vente/EspaceProduits/Main/StyledMainEspaceProduits.styled'
import StyledTousLesProduits from './components/MainContent/Vente/EspaceProduits/TousLesProduits/StyledTousLesProduits.styled'
import StyledMainStock from './components/MainContent/Vente/EspaceProduits/Stocks/StyledMainStock.styled'
import StyledMainVendu from './components/MainContent/Vente/EspaceProduits/Vendu/StyledMainVendu.styled'
//user
import StyledMainInfoUser from './components/MainContent/UserSpace/InfoUser/StyledMainInfoUser.styled'
import StyledMainPayment from './components/MainContent/UserSpace/Payment/StyledMainPayment.styled'
import StyledMainAchats from './components/MainContent/UserSpace/Achats/StyledMainAchat.styled'
//admin
import StyledMainAdmin from './components/MainContent/Admin/StyledMainAdmin.styled'
import StyledMainAdminUserList from './components/MainContent/Admin/Users/StyledMainAdminUserList.styled'
import MainAdmin from './components/MainContent/Admin/MainAdmin'
//login 
import StyledMainLogin from './components/Auth/StyledMainLogin.styled'
import StyledMainInscription from './components/Auth/Inscription/StyledMainInscription.styled'
import ProductArticles from './components/MainContent/Vente/Articles/ProductArticles'

// const isAuthenticated = () => {
//   return true;
// }

// const redirectIfUser = () => {
//   if(!isAuthenticated()) {
//     try {
//       window.location.href = '/login';  
//     } catch (error) {
//       console.log(error);
//     }
//   }
// }

// const logout = () => {
//   window.location.href = '/login';
// }

const CheckUserAuthentication = ({children}) => {
    const StoredDataString = localStorage.getItem('userInfo');
    const StoredDataObject = JSON.parse(StoredDataString);
    
      if(StoredDataObject){
        console.log(StoredDataObject.accessToken);
        return children
        // return children;
      }else{
        return <Navigate to="/login" replace/>
      }
}


const router = createBrowserRouter([
  {
    path:'/login',
    element: <StyledMainLogin/>,
  },
  {
    path: '/inscription',
    element: <StyledMainInscription/>
  },
  {
    path : '/admin',
    element : <MainAdmin/>,
    children : [
      {
        path : 'userList',
        element : <div className="">userList</div>
      },
      {
        path : 'productList',
        element : <div className="">Produits</div>
      }
    ]
  },
  {
    path:'/',
    element : <MainContent/>,
    errorElement : <div className="">Error</div>,
    children:[
      {
        path:'',
        element: <MainHome/>
      },
      {
        path: 'vetements',
        element : <MainVetement/>
      },
      {
        path: 'accessoires',
        element : <div className="">accessoires</div>
      },
      {
        path: 'chaussures',
        element : <div className="">chaussures</div>
      },
      {
        path: 'sous_vetements',
        element : <div className="">sous-vetements</div>
      },
      {
        path: 'user_account',
        element : <CheckUserAuthentication> <StyledMainUser/> </CheckUserAuthentication>,
        
        children : [
          {
            path: '',
            // path: 'info_user',
            element : <StyledMainInfoUser/>
          },
          {
            path: 'payment',
            element : <StyledMainPayment/>
          },
          {
            path: 'achats',
            element : <StyledMainAchats/>
          }
        ],
        // loader : redirectIfUser
      },
      {
        path: 'panier',
        element : <StyledMainCart/>
      },
      {
        path: 'vendre',
        element : <StyledMainVente/>,
        children:[
          // {
          //   path: '',
          //   element : <StyledMainGuidelines/>
          // },
          // {
          //   path: 'espace-vente',
          //   element : <StyledEspaceVente/>
          // },
          {
            path: '',
            element : <StyledEspaceVente/>
          },
          {
            path: 'tout-produit',
            element : <StyledMainEspaceProduct/>,
            children : [
              {
                path: 'tous',
                element : <StyledTousLesProduits/>
              },
              {
                path: 'vendu',
                element : <StyledMainVendu/>
              },
              {
                path: 'stock',
                element : <StyledMainStock/>
              }
            ]
          },
          {
            path : 'article/:product_id',
            element : <ProductArticles/>
          }
        ]
      },
      {
        path : 'details/:product_id/:category_id',
        element : <StyledMainDetails/>
      }
    ]
  }
])

function App() {
  return <RouterProvider router={router}/>
}

export default App
