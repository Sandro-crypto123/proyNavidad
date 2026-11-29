function Agradecimiento(){
    return(
        <div>
            <div className="row">
                <div className="col">
                    {/* carrusel */}
                    <div id="carouselExample" className="carousel slide">
                    <div className="carousel-inner">
                        <div className="carousel-item active">
                        <img src="/agra1.jpg" className="d-block w-100" alt="..." style={{width:"100%",height:"400px"}} /> 
                        </div>
                        <div className="carousel-item">
                        <img src="/agra2.jpg" className="d-block w-100" alt="..." style={{width:"100%",height:"400px"}} />
                        </div>
                        <div className="carousel-item">
                        <img src="/agra3.jpg" className="d-block w-100" alt="..." style={{width:"100%",height:"400px"}} />


                        </div>
                        <div className="carousel-item">
                        <img src="/agra4.jpg" className="d-block w-100" alt="..." style={{width:"100%",height:"400px"}} />

                        
                        </div>
                        <div className="carousel-item">
                        <img src="/agra5.jpg" className="d-block w-100" alt="..." style={{width:"100%",height:"400px"}} />

                        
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
                    {/* carrusel */}
                </div>
                <div className="col">
                    {/* cartilla */}
                    <div className="card" style={{width:"100%",height:"400px"}}>
                    <img src="/navidad.jpg" className="card-img-top" alt="..." style={{width:"100%",height:"500px"}}/>
                    <div className="card-body">
                        <h5 className="card-title"></h5>
                        <p className="card-text"></p>
                       
                    </div>
                    </div>

                    {/* cartilla */}
                </div>


            </div>
            <div className="row">
                <h3 className="fon">Créditos Navideños  </h3>
                <p style={{fontStyle :"italic"}}>Un reconocimiento a las voces, rostros y creadores del cine y la música que ayudaron a dar forma a la Navidad que conocemos hoy. Desde los clásicos que marcaron época hasta las propuestas que acompañan cada diciembre, cada obra suma un matiz distinto a esta celebración.</p>
                <h3>Para quienes visitan este espacio</h3>
                <p style={{fontStyle :"italic"}}>Las fechas pasan y las tendencias cambian, pero lo que hace valiosa a una historia —ya sea una tradición antigua, una canción, una película o un videojuego— es la capacidad de reunirnos y recordarnos qué es lo importante: el afecto, la memoria compartida y el tiempo con quienes queremos.</p>
            </div>


        </div>

    );
}
export default Agradecimiento;