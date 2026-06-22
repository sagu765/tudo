function List (){
    let cars = ["BMW", "MERCEDES", "AUDI"]
    
    return(
        <>
          <ul>
           {cars.map((car, index) => <li key={index}>{car}</li>)}
          </ul>
        </>
    )
}