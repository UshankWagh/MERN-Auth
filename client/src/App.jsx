import './App.css'
import { Routes, Route } from 'react-router-dom'

import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import AllUsers from './pages/AllUsers'
import PrivateRoute from './components/PrivateRoute'
import Profile from './pages/Profile'

function App() {

  return (
    <div className="h-screen">
      <Routes>


        {/* Global Routes */}

        <Route path='signin' element={<SignIn />} /> {/* After signin signup save the required data of user in Global state "auth" for data fetching other pages */}
        <Route path='signup' element={<SignUp />} />
        <Route path='all-users' element={<AllUsers />} />



        {/* Private Route */}

        {/* ---- Authentic routes */}

        <Route path='is-authentic/' element={<PrivateRoute />}>
          <Route path='' element={<p className='text-2xl font-bold'>Authentic</p>} />
        </Route>

        {/* ---- Authorized routes */}

        <Route path='shop-owner/' element={<PrivateRoute role={1} />}>
          <Route path='profile/:id' element={<Profile role={1} />} />
        </Route>
        <Route path='customer/' element={<PrivateRoute role={2} />}>
          <Route path='profile/:id' element={<Profile role={2} />} />
        </Route>



        {/* Default Route */}

        <Route path='*' element={
          <>
            <button className="btn btn-neutral">Neutral</button>
            <button className="btn btn-primary">Primary</button>
            <button className="btn btn-secondary">Secondary</button>
            <button className="btn btn-accent">Accent</button>
            <button className="btn btn-info">Info</button>
            <button className="btn btn-success">Success</button>
            <button className="btn btn-warning">Warning</button>
            <button className="btn btn-error">Error</button>
          </>
        } />
      </Routes>
    </div>
  )
}

export default App
