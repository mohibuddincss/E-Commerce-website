import React from 'react'
import { useState, useEffect } from 'react'

function useFetch(url) {
 const [loading , setLoading] = useState(true)
 const [error , setError] = useState(false)
 const [product , setProduct] = useState(null)
 
 useEffect(()=>{
  fetch(url)
  .then(res=>res.json())
  .then(res=>{
   console.log(res);
   setProduct(res);
  })
  .catch((err)=>{
   console.log(err);
   setError(true);
   
  })
  .finally(()=>{
   setLoading(false)
  })
 },[])

    return[loading , error , product]
  
}

export default useFetch
