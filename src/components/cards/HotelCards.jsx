import { Component } from "react";


class HotelCards extends Component{
    constructor(props){
        super(props)
    }
    render(){
          console.log(this.props);
            return <>
            {/* <div style={{border:"solid gray",display:"flex",flexWrap:"wrap", gap:"20px"}}/>  */}
            
            
            <div id="hotelCards" style={{border:"solid black 2px",backgroundColor:"orange",width:"300px",textAlign:"center"}}>

               
                
                <img src={this.props.src} alt={this.props.title} style={{width:"150px"}}  />
                <h1>{this.props.title}</h1>
                <p>{this.props.description}</p>

              
                <span>📍{this.props.location}</span>
            
                  <br/>
                <strong>Price: ₹{this.props.price}</strong>
                <p>Rating <span>{this.props.rating}</span></p>
                
                {/* <p>amenities {this.props.amenities.join(",")}</p> */}
               
                <strong>amenities:</strong>

                <ol>
                    {this.props.amenities.map(amenite=>
                    <li>{amenite}</li>
                
                    )}</ol>
                  </div> 
        
        </>
    }
}
export default HotelCards