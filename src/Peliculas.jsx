function Peliculas() {
    return(
        <div>
            
            
            {/* carruseal */}
            <div className="row">
                <div className="col">
                    <div id="carouselExample" className="carousel slide" style={{width:"100%",margin:"0 auto"}}>
                    <div className="carousel-inner">
                        <div className="carousel-item active">
                        <img src="/images.jpg" className="d-block w-100" alt="..."  style={{width:"100%",height:"600px" }} ></img>
                        </div>
                        <div className="carousel-item">
                        <img src="/nav2.jpg" className="d-block w-100" alt="..."  style={{width:"100%",height:"600px"}}></img>
                        </div>
                        <div className="carousel-item">
                        <img src="/nav3.jpg" className="d-block w-100" alt="..."  style={{width:"100%",height:"600px"}}></img>
                        </div>
                        <div className="carousel-item">
                        <img src="/nav4.avif" className="d-block w-100" alt="..."  style={{width:"100%",height:"600px"}}></img>
                        </div>
                        <div className="carousel-item">
                        <img src="/nav5.jpg" className="d-block w-100" alt="..."  style={{width:"100%",height:"600px"}}></img>
                        </div>


                    </div>

                    <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Previous</span>
                    </button>
                    <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                        <span className="carousel-control-next-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Next</span>
                    </button>
                </div>

                    
                    

                    </div>
                    
            </div>
            {/* carrusela */}
           
            
        </div>
    );
}
export default Peliculas;