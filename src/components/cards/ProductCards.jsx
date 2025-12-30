import { Component } from "react";

export default class ProductCards extends Component{
    constructor(props){
        super(props)
    }
    render(){
        console.log("product",this.props)
        return (
            <>
            <div id="productCards"  style={{border:"solid black 2px",backgroundColor:"orange",width:"300px",textAlign:"center"}}>
                <img src={this.props.src} alt={this.props.title} style={{width:"150px"}}/>
                <h1>{this.props.title}</h1>
                <p>{this.props.description}</p>
                <p>{this.props.brand}</p>
                <h4>Price: ₹{this.props.price}</h4>
                <strong>Rating: {this.props.rating}</strong>
                <h4>{this.props.inStock}</h4>
                 <p><h4>inStock: {this.props.inStock?"Available👍":"Not available👎"}</h4></p>
            </div>
            </>
        )
    }
}