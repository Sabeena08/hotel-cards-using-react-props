import { Component } from "react";

export default class FoodCards extends Component{
    constructor(props){
        super(props)
    }
    render(){
        console.log("food",this.props)
        return (
            <>
            <div id="foodCards" style={{border:"solid black 2px",backgroundColor:"orange",width:"300px",textAlign:"center"}}>
                <img src={this.props.src} alt={this.props.category} style={{width:"150px"}} />
                <h1>{this.props.title}</h1>
                <strong >Price: ₹{this.props.price}</strong>
                <h3>{this.props.isveg}</h3>
                <span>Category: {this.props.category}</span>
                <h4>Rating : {this.props.rating}</h4>
                <p>{this.props.description}</p>
                <p><h5>isVeg: {this.props.veg?"Available":"Not available"}</h5></p>
            </div>
            </>
        )
    }
}