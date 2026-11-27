function App(){
   let name="virat";
   function Change()
   {
    name="kholi"
    console.log(name);
   }
  return(
    <>
    <h1>{name}</h1>
    <button onClick={Change}>Change Name</button>
    </>
)
}
  export default App;