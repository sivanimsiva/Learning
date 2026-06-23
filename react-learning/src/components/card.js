
function Card(props){
    return(
        <div className="card">
            <img src={props.cardContent.imgSrc}/>
            <h2>{props.cardContent.placeName}</h2>
            <p>{props.cardContent.placeDescription}</p>
            <button>Add to Favourites</button>
        </div>
    )
}
export default Card;