import styles from "./Header.module.css"
function Header(){
    return(
        <header className={styles.header}>
            <span> Senai </span>
            <nav>
                <a href="/login" >Login</a>
                <a href="/register">Register</a>
            </nav>
        </header>
    );
}

export default Header;