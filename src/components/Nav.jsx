function Nav() {
    return(
        <div className="navContain">
            <nav>
                <input id="menuToggle" type="checkbox" />
                <label htmlFor="menuToggle" className="openMenuIcon">
                    <svg xmlns="http://www.w3.org/2000/svg" height="32px" viewBox="0 -960 960 960" width="32px" fill="#000"><path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z"/></svg>
                </label>
                <label className="overlay" htmlFor="menuToggle"></label>
                <div className="linksContainer">
                <label htmlFor="menuToggle" className="closeMenuIcon">
                    <svg xmlns="http://www.w3.org/2000/svg" height="32px" viewBox="0 -960 960 960" width="32px" fill="#000"><path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/></svg>
                </label>
                <a href="#" className="homeLink">Home</a>
                <a href="#">About</a>
                <a href="#">Projects</a>
                <a href="#">Contact</a>
                </div>
            </nav>
        </div>
    )
}

export default Nav;