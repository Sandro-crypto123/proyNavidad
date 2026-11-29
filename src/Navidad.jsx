import { Routes, Route, Link,useLocation} from "react-router-dom";
import Peliculas from "./Peliculas.jsx";
import VideoJuegos from "./VideoJuegos";
import Musica from "./Musica.jsx";
import Historia from "./Historia.jsx";
import Agradecimiento from "./Agradecimiento.jsx";




function Navidad() {
    const titulo=useLocation();
    
    return (
        
        <div>
            {titulo.pathname === "/" && (
                <div className="bg-danger text-white text-center py-4">
                    <h1 className="display-4 fw-bold">Historia de la Navidad</h1>
                </div>
            )}
            {titulo.pathname === "/Peliculas" && (
                <div className="bg-danger text-white text-center py-4">
                    <h1 className="display-4 fw-bold">Peliculas Navideñas</h1>
                </div>
            )}
            {titulo.pathname === "/VideoJuegos" && (
                <div className="bg-danger text-white text-center py-4">
                    <h1 className="display-4 fw-bold">Videojuegos Navideños</h1>
                </div>
            )}
            {titulo.pathname === "/Musica" && (
                <div className="bg-danger text-white text-center py-4">
                    <h1 className="display-4 fw-bold">Musica Navideña</h1>
                </div>
            )}
            {titulo.pathname === "/Agradecimiento" && (
                <div className="bg-danger text-white text-center py-4">
                    <h1 className="display-4 fw-bold">Agradecimiento</h1>
                </div>
            )}
            
            
            {/* el navegador  */}


                <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid">
                    <a className="navbar-brand" href="#">Navbar</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <Link className="nav-link active" to="/">Historia </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link active" to="/Peliculas">Peliculas </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link active" to="/VideoJuegos">Videojuegos </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link active" to="/Musica">Musica </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link active" to="Agradecimiento">Agrecimiento </Link>
                        </li>
                        
                        <li className="nav-item">
                        <a className="nav-link disabled" aria-disabled="true"></a>
                        </li>

                        
                    </ul>
                    </div>
                </div>
                </nav>
            {/* el navegador*/}
            <div className="row">
                <div className="col-8">
                    <Routes>
                        <Route path="/" element={<Historia />} />
                        <Route path="/Peliculas" element={<Peliculas />} />
                        <Route path="/VideoJuegos" element={<VideoJuegos />} />
                        <Route path="/Musica" element={<Musica />} />
                        <Route path="/Agradecimiento" element={<Agradecimiento />} />
                    </Routes>
                </div>

                <div className="col-3">
                    <h5>Redes sociales</h5>
                    <a href="https://facebook.com">Facebook</a>
                    <br />
                    <a href="https://instagram.com">Instagram</a>
                    <br />
                    <a href="https://tiktok.com">TikTok</a>
                </div>
            </div>
            <div>
                <footer className="text-center"> Diseñado y elaborado por Sandro Morales Gutierrez</footer>
            </div>
            

        </div>
    );




}
export default Navidad;