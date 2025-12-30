import { Component } from "react";

export default class MovieCards extends Component{
    constructor(props){
        super(props)
    }
    render(){
        console.log("movie",this.props)
        return(
        <>
        <div id="moviecards"  style={{border:"solid black 2px",backgroundColor:"orange",width:"300px",textAlign:"center"}}>
        <img src={this.props.src} alt={this.props.title} style={{width:"150px"}} />
        <h1>{this.props.title}</h1>
        <p>{this.props.des}</p>
        <strong>Rating: {this.props.rating}</strong>
        <h4>Year: 🗓️ {this.props.year}</h4>
        <h4>Duration: ⌚<span>{this.props.duration}</span></h4>
        <strong>Genre: </strong>

                <ol>
                    {this.props.genre.map(genr=>
                    <li>{genr}</li>
                
                    )}</ol>
        </div>
        </>
        )
    }
}