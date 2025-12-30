import { Component } from "react";
import HotelCards from "./components/cards/HotelCards";
import { foodCards, hotelCards,movieCards,productCards } from "./data";
import FoodCards from "./components/cards/FoodCards";
import MovieCards from "./components/cards/MovieCards";
import ProductCards from "./components/cards/ProductCards";
export default class Cards extends Component{
    constructor(props){
        super(props)
    }
    render (){
        console.log(hotelCards);
        return (
            <>
            
                {/* <img src={this.props.imgsrc} alt={this.props.imgAlt }
                 style={{width:"100px",display:"flex",justifyContent:"center",padding:"left"}} />
                <h1>{this.props.title}</h1>
                <p>{this.props.description}</p> */}
             
             <div style={{backgroundColor:"#1E293B",overflow:"hidden"}}>
             <center><h1 style={{color:"hotPink"}}>Hotel Cards</h1></center>
             <div style={{width:"100%",backgroundColor:"#C19A6B",border:"4px dotted red",display:"flex",flexWrap:"wrap"
                ,gap:"20px",overflow:"hidden",justifyContent:"center",alignContent:"center"
             }}>
              {hotelCards.map(hotelCard =>{
                return <HotelCards title={hotelCard.title} src={hotelCard.imgSrc} description=
                {hotelCard.description} price={hotelCard.pricePerNight} rating={hotelCard.rating}
                location={hotelCard.location} amenities={hotelCard.amenities}/>
              })}
</div>
</div>

             <div style={{backgroundColor:"#1E293B",overflow:"hidden"}}>
             <center><h1 style={{color:"hotPink"}}>Food Cards</h1></center>
             <div style={{width:"100%",backgroundColor:"#C19A6B",border:"4px dotted red",display:"flex",flexWrap:"wrap"
                ,gap:"20px",overflow:"hidden",justifyContent:"center",alignContent:"center"
             }}> 
            {foodCards.map(foodCard=>{
                return <FoodCards title={foodCard.title} src={foodCard.imgSrc} des={foodCard.description}
                category={foodCard.category} price={foodCard.price} rating={foodCard.rating} isveg={foodCard.isVeg}/>
            })}
</div>
</div> 
                <div style={{backgroundColor:"#1E293B",overflow:"hidden"}}>
             <center><h1 style={{color:"hotPink"}}>Movie Cards</h1></center>
             <div style={{width:"100%",backgroundColor:"#C19A6B",border:"4px dotted red",display:"flex",flexWrap:"wrap"
                ,gap:"20px",overflow:"hidden",justifyContent:"center",alignContent:"center"
             }}>
            {movieCards.map(moviecard=>{
                return <MovieCards title={moviecard.title} src={moviecard.imgSrc} des={moviecard.description}
                year={moviecard.releaseYear} rating={moviecard.rating} duration={moviecard.duration} genre={moviecard.genre}/>
            })}
</div>  
</div>

             <div style={{backgroundColor:"#1E293B",overflow:"hidden"}}>
             <center><h1 style={{color:"hotPink"}}>Product Cards</h1></center>
             <div style={{width:"100%",backgroundColor:"#C19A6B",border:"4px dotted red",display:"flex",flexWrap:"wrap"
                ,gap:"20px",overflow:"hidden",justifyContent:"center",alignContent:"center"
             }}>
                {productCards.map(productcard=>{
                    return <ProductCards title={productcard.title} src={productcard.imgSrc} des={productcard.description}
                    brand={productcard.brand} price={productcard.price} rating={productcard.rating} inStock={productcard.inStock}/>
                })}
    </div>
    </div>

             
            </>


        );

    }
}
