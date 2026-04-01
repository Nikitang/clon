import { memo } from 'react';
import styles from './Navbar.module.scss';
import { classNames } from 'shared/lib/classNames/classNames';

interface NavbarProps {
    className?: string;
}

export const NavbarComponent = ({ className }: NavbarProps) => {
    return <div className={classNames(styles.Navbar, {}, [className])}></div>;
};

export const Navbar = memo(NavbarComponent);
