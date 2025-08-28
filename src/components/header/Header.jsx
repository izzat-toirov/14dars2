import React from 'react'
import "./Header.scss"
import { Heart, Menu, Search, User } from 'lucide-react'

const Header = () => {
  const LISTS = ["home", "about", "contact"]
  return (
    <header className="header">
        <div className="container">
            <nav className="navbar">
            <h3 className="navbar__logo">User Profiles</h3>
            <ul className="navbar__lists">
              {
                        LISTS?.map((item, index) => {
                            return <li className='navbar__list' key={index}>
                                <a href="#">
                                    <span>{item}</span>
                                </a>
                            </li>
                        })
                    }
            </ul>
            <div className="navbar__menu">
                    <Menu />
                </div>
        <div className="navbar__options">
                    <Search />
                    <Heart />
                    <User />
                </div>
            </nav>
        </div>
    </header>
  )
}

export default Header