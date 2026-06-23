import Header from "./components/header";
import Hero from "./components/hero";
import Footer from "./components/footer";
import cardData from "./components/cardData";
import Card from "./components/card";
import "./style.css"
//functional component
function MyApp() {
  let card=cardData.map((cardItem)=>{
    return(
      <Card
        cardContent={{
        imgSrc:cardItem.imgSrc,
        placeName:cardItem.placeName,
        placeDescription:cardItem.placeDescription,
        }}
      />
    )
  }
)
  return (
    <div>
      <Header/>
      <Hero/>
     <div className="card-container">
        <div>
          <h1>Destinations</h1>
           {card}
        </div>  
        <div>
          <aside>Favourites</aside>
        </div>
      </div>
      <Footer/>
    </div>
)
}
export default MyApp;
