import Card from "./Card";
function Mobiles(){

    return(
        <>
         <h1>Mobiles</h1>    
         <div className="mob">
        <Card name="oppo" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsEnhZrhxbcE3SBU-aEBj7Eo96aaN10WTLR9tHKUXrVw&s=10" price="18000"/>
        <Card name="redmi" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQORMejwS9Qx1TXRvsQjWvH8NDAuDGlC1M79A39hHt_-w&s=10" price="21000"/>
        <Card name="realme" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3C_4-WS8R918Tm3Bdi-r8vgGgWkkTxfbqqy9iKn_sew&s=10" price="24000"/>
        <Card name="apple" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmahfMXmoydmIIIHGTvNElJJnZqP3hLf3xNIgpMYGzNw&s=10" price="210000"/>
        </div> 
        </>
    )
}
export default Mobiles;