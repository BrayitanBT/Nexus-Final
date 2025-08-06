import React from 'react'
import Header from '../components/Header';
import UserPanel from '../components/UserPanel';

const User = () => {
  return (
    <div>
        <Header/>
        <UserPanel/>
        {/* Las tarjetas de videojuegos solo se muestran desde UserPanel al presionar el botón */}
    </div>
  )
}

export default User
