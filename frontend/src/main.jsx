import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ShopContextProvider from './context/ShopContext.jsx';
import { StoreSettingsProvider } from './context/StoreSettingsContext.jsx';
import { Toaster } from 'react-hot-toast';
import ShopProvider from './context/ShopProvider.jsx';


createRoot(document.getElementById('root')).render(

  // <StoreSettingsProvider>
  //   <ShopContextProvider> 
  <ShopProvider>
    <ToastContainer
      position="top-center"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
    />
    <Toaster />
    <App />
  </ShopProvider>
  //   </ShopContextProvider>
  // </StoreSettingsProvider>

)
