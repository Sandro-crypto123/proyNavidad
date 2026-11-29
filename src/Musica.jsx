import {useState} from "react";

function Albun({titulo,imagen,banda}) {
    const [likes, setLikes]=useState(0);
    const [disLikes, setDisLikes]=useState(0);
    const sumar=()=>{
        setLikes(likes+1);
    }
    const restar=()=>{
        setDisLikes(disLikes +1)
    }
    
    return(
        <div>
            <img src={imagen} 
            style={{width:"100%",height:"300px"}}
            
            />
            <div className="card-body">
                <h5>{titulo}</h5>
                <p>{banda}</p>

            </div>
            <button className="btn btn-success" onClick={sumar}>

                    dale like a tu banda ( {likes})

            </button>
            <button className="btn btn-danger" onClick={restar}>
                    dale dislike si no te gusta ({disLikes})
            </button>
        </div>
    );

}

function Musica() {
    return( 
        <div >
            <div className="row">
                <div className="col">
                    
                    <Albun
                    titulo="A Twisted Christmas (2006)"
                    banda="Twisted Sister"
                    imagen="/alb1.jpg"
                    />
                </div>
                <div className="col">
                     <Albun
                    titulo="Christmas Songs (2013)"
                    banda="Bad Religion "
                    imagen="/alb2.jpg"
                    
                    />
                </div>
                <div className="col">
                     <Albun
                    titulo="The Beach Boys' Christmas Album (1964)"
                    banda="The Beach Boys "
                    imagen="/alb3.jpg"
                    
                    />
                </div>

            </div>
            
            <div className="row">
                <div className="col">
                     <Albun
                    titulo="Christmas with Weezer (2008)"
                    banda="Weezer"
                    imagen="/alb4.jpg"
                    
                    />
                </div>
                <div className="col">
                     <Albun
                    titulo="Sleddin' Hill, A Holiday Album (2012)"
                    banda="August Burns Red"
                    imagen="/alb5.jpg"
                    
                    />
                </div>

                <div className="col">
                     <Albun
                    titulo="The Jethro Tull Christmas Album (2003)"
                    banda="Jethro Tull "
                    imagen="/alb6.jpg"
                    
                    />
                </div>
            </div>
        </div>

    );

}
export default Musica;