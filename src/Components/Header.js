import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div>
      <Link to={"/home"}>Homepage</Link>
      <Link to={"/about"}>RegisterForm</Link>
      <Link to={"/ListPage"}>ListPage</Link>
    </div>
  )
}

export default Header
