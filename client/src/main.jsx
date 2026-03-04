import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { CookiesProvider } from 'react-cookie';
import { store } from './redux/store.js';
import { Provider } from 'react-redux'

import './index.css'
import App from './App.jsx'
import Navbar from './components/Navbar.jsx';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    {/* <StrictMode> */}
    <CookiesProvider defaultSetOptions={{ path: '/' }}>
      <Provider store={store}>
        <Navbar>
          <App />
        </Navbar>
      </Provider>
    </CookiesProvider>
    {/* </StrictMode> */}
  </BrowserRouter>
)
