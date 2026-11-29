import { Link } from "react-router-dom";
 function CartaNav({titulo,descripcion,imagen}) {
        return (
            <div>
                {/* cartilla*/}
                <div className="card" style={{width:"18rem"}}>
                    <img src={imagen} style={{width:"100%",height:"400px"}}></img>
                    <div className="card-body">
                        <h5>{titulo}</h5>
                        <p>{descripcion}</p>

                    </div>
                </div>
                {/* cartilla */}
            </div>
        );


 }

function Historia(){
    return(
        <div>
            <div className="row"> 
                <div className="col">
                    <CartaNav 
                        titulo="Raíces precristianas y el solsticio de invierno"
                        imagen="/hisnav1.jpg"
                        descripcion="Mucho antes del cristianismo, diversas culturas celebraban el regreso gradual de la luz solar tras los días más cortos del año. En Roma destacaban las Saturnales, con banquetes e intercambio de regalos, así como la festividad oficial del Sol Invictus cada 25 de diciembre, mientras que los pueblos germánicos celebraban el Yule encendiendo troncos y decorando con ramas perennes para invocar la fertilidad y la vida en pleno invierno.."

                    />
                </div>
                <div className="col">
                    <CartaNav 
                        titulo="Fijación cristiana y tradición medieval"
                        imagen="/hisnav2.jpg"
                        descripcion="El término Navidad proviene del latín nativitas, pero los primeros cristianos no conmemoraban esta fecha sino hasta el siglo IV, cuando la Iglesia la fijó el 25 de diciembre en el calendario romano de 336 d. C. para integrar los festejos invernales del Imperio. Durante la Edad Media la celebración combinó misas solemnes, mercados y villancicos, cobrando un fuerte impulso popular en 1223 cuando San Francisco de Asís organizó en Italia el primer pesebre viviente. "

                    />
                </div>
                
                <div className="col">
                    <CartaNav 
                        titulo="Reformas, prohibiciones y reinvención victoriana"
                        imagen="/hisnav3.jpg"
                        descripcion="Entre los siglos XVI y XVII, la Reforma protestante y movimientos puritanos cuestionaron la festividad por considerarla excesiva o carente de sustento bíblico, llegando incluso a prohibirla temporalmente en Inglaterra y algunas colonias norteamericanas. No fue sino hasta el siglo XIX cuando autores como Charles Dickens y la cultura victoriana reinventaron la Navidad como una fiesta centrada en el hogar, la familia y la caridad, época en la que también la figura histórica de San Nicolás de Bari terminó de moldearse en el moderno Papá Noel o Santa Claus."

                    />
                </div>
                 <div className="col">
                    <CartaNav 
                        titulo="Modernidad, globalización y sincretismo actual"
                        imagen="/hisnav4.jpg"
                        descripcion=" Entre los siglos XIX y XX, el auge del comercio, las tarjetas postales y la música popular transformaron la Navidad en un fenómeno cultural y económico de alcance mundial. El árbol iluminado de origen germánico se extendió por todo el planeta y las costumbres europeas se fusionaron con tradiciones, climas y gastronomías locales, consolidando una celebración contemporánea donde conviven el sentido religioso, la reunión familiar y las dinámicas comerciales de fin de año."

                    />
                </div>
            </div>
            



        </div>
    );
}
export default Historia; 