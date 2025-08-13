import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import './layout.css';
import d1 from '../../../Asserts/Img/law.svg';
import { Icon } from '@iconify/react';

export default function Layout() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="logo">
          <img src={d1} alt="Logo" />
        </div>

        <nav>
          <ul className="nav-list">
            <li>
              <NavLink to="/" className="nav-item">
                <Icon icon="material-symbols:home-outline" width={22} className="nav-icon" />
                Home
              </NavLink>
            </li>

            <li>
              <NavLink to="/dashboard" className="nav-item">
                <Icon icon="mdi:view-dashboard" width={22} className="nav-icon" />
                Dashboard
              </NavLink>
            </li>

            <li>
              <NavLink to="/dashboard/mycase" className="nav-item">
                <Icon icon="icon-park-outline:tool" width={22} className="nav-icon" />
                Nearby Mechanics
              </NavLink>
            </li>

            <li>
              <NavLink to="/dashboard/myprofile" className="nav-item">
                <Icon icon="mdi:account-circle-outline" width={22} className="nav-icon" />
                My Profile
              </NavLink>
            </li>

            <li>
              <NavLink to="/dashboard/seemechinal" className="nav-item">
                <Icon icon="mdi:car-wrench" width={22} className="nav-icon" />
                All Mechanics
              </NavLink>
            </li>

            <li>
              <NavLink to="/dashboard/topmechinal" className="nav-item">
                <Icon icon="mdi:trophy-outline" width={22} className="nav-icon" />
                Top Mechanics
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/contactusadmin" className="nav-item">
                <Icon icon="mdi:contact" width={22} className="nav-icon" />
                Contact Us 
              </NavLink>
            </li>
          </ul>
        </nav>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
