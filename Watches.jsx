import Card from "./Card";
function Watches(){
    return(
        <>
         <h1>Watches</h1>
        <div className="watch">

        <Card name="Casio" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQIjs8h-dsVYCxyajhz9_69IoHqfwROOC0bdhKJd-txw&s=10" price="2000"/>
        <Card name="TimeX" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkw4TQ2d3hyWr9rW6qYfejVIjoWDIuDNprmL06ObgFLQ&s=10" price="3500"/>
        <Card name="Rolex" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzpel1t62QPDejRHRD8bKMu8oh414gTk4RqH1M-e-opw&s" price="25000"/>
        </div> 

        
       </>
    )
    
}
export default Watches;
