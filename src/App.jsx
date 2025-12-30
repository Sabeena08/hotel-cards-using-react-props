import { Component } from "react";
import Child from "./Child";
import Cards  from "./Cards";
import DefaultProps from "./DefaultProps";
// import cardDetails from "./data";
// import hotelCards from "./data";



class App extends Component{
  render(){
    return(
      <>
    {/* <Child ename="haidi" age={20} 
      present={true} 
      otherdetails={null}
      skils={["java","python","UI/UX"]}
      empadress={{city:"hyderabad",street:"kphb"}}
      empdata={function () {console.log("hello")}}
    />  */}
    {/* <Child ename="deepa" age={21}></Child>
    <Child ename="rashmika" age={22}></Child> */}
     {/* <Cards
            imgsrc="https://frontends.udemycdn.com/frontends-homepage/staticx/udemy/images/cert-prep/comptia-thumbnail.png"
              imgAlt=" card-1" 
              title="CompTIA" 
              description="Cloud,Networking.CyberSecurity"
           />
   <Cards
              imgsrc="https://frontends.udemycdn.com/frontends-homepage/staticx/udemy/images/cert-prep/aws-thumbnail.png"
              imgAlt=" card-2"
              title="AWS" 
              description="Cloud,AI,clouding,Networking"
            />
    <Cards
             imgsrc="https://frontends.udemycdn.com/frontends-homepage/staticx/udemy/images/cert-prep/pmi-thumbnail.png" 
              imgAlt=" card-3" 
              title="PMI" 
              description="Project &Program Management"
            /> */}
    {/* {cardDetails.map(res=>(
      <Cards imgsrc={res.imgsrc} imgAlt={res.imgAlt} title={res.title} 
      description={res.description}/>
    ))
      
    } */}
   
    
    {/* <Cards/> */}
    <DefaultProps mobileNo={9809897689} username="prince_mahesh_babu"/>
    </>
    
    );
  }

}
export default App;// it is parent component