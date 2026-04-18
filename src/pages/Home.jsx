import ProductCard from '../components/ProductCard';
import '../App.css'
import useFetch from '../hooks/useFetch';
import { useNavigate } from 'react-router-dom';

function Home() {
  const [loading , error , product] = useFetch('https://dummyjson.com/products')

  const navigate = useNavigate()

  return (
  
   <div >
     <h1>Product</h1>
    {loading && <h1>Loading...</h1> }
    {error && <h1>Error Occured</h1> }

    <div className="products-container">
      {product && product.products.map((item)=>(
        <ProductCard key={item.id} 
        title={item.title} 
        thumbnail={item.thumbnail}
         price={item.price}
             product={item}
             showMore={()=>navigate(`product/${item.id}`)} />
      ))}
    </div>
   </div>
  )
}

export default Home
