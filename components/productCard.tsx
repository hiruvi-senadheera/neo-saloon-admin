export default function ProductCard(props:any){

  return(

    <div>
      <h1>{props.name}</h1>
      <img src = {props.imageUrl}/>
      <p>Price : {props.price}</p>
    </div>

  )

}