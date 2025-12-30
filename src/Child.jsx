import { Component } from "react";

class Child extends Component{
    Constructor(props){
        Super(props)
    }
    render (){
        console.log(this.props);
        // return<h1>Welcome to Child</h1>
        
        return <>
            
        <p >My name is {this.props.ename} and age is {this.props.age} 
            when it come to my skill is{this.props.skils[1]}
             and finally my adress is {this.props.empadress.street}
              {this.props.empdata()}</p>
       
      
        
        </>

        
    }

}
export default Child;//child component