import Image from 'next/image';
import logo from '@/assets/logo.png';
import classes from './main-header.module.css';
import Link from 'next/link';
import MainHeaderBackground from './main-header-background';
import NavLink from './nav-link';

export default function MainHeader() {
  return (
    <>
    <MainHeaderBackground />
    <header className={classes.header}>
      <Link href="/" className={classes.logo}>
        <Image src={logo} alt="NextLevel Food" priority />
        <h1>NextLevel Food</h1>
      </Link>
      <nav className={classes.nav}>
        <ul>
          <li><NavLink href="/meals">Meals</NavLink></li>
          <li><NavLink href="/community">Community</NavLink></li>
          </ul>
        </nav>
      </header>
    </>
  );
}