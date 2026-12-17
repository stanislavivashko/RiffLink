  import { useState, useEffect } from 'react';

  export function useGuitarists(name,genre) {
    const [guitarists, setGuitarists] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'
    
    
    
  
    useEffect(() => {
      const fetchGuitarists = async () => {
        try {
          setLoading(true);
          const response = await fetch(`${API_URL}/api/guitarists`);

          if (!response.ok) {
            throw new Error(`Помилка HTTP: ${response.status}`);
          }

          const data = await response.json();
          setGuitarists(data);
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      };

      fetchGuitarists();
    }, []);

    return { guitarists, loading, error };
  }




  export function useGuitaristById(id) {
    const [guitarist, setGuitarist] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

    useEffect(() => {
      if (!id) {
        setGuitarist(null);
        setError(null);
        return;
      }
      
      const fetchGuitarist = async () => {
        setLoading(true);
        setError(null);
        try {
          const response = await fetch(`${API_URL}/api/guitarists/${id}`);
          if (!response.ok) {
            throw new Error('Гітариста з таким ID не знайдено');
          }
          const data = await response.json();
          setGuitarist(data);
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      };

      fetchGuitarist();
    }, [id]);

    return { guitarist, loading, error };
  }

  /*  export function useaddGuitarists(name,genre){
      const [guitarists, setGuitarists] = useState([]);
      const [loading, setLoading] = useState(true);
      const [error, setError] = useState(null);
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'
  
      const addGuitaristFetch = async() =>{
        try{
          setLoading(true)
          const response = await fetch(`${API_URL}/api/guitarists`,{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body: JSON.stringify({name,genre})
          })
          if (!response.ok){
            throw new Error(`помилка ${response.status}`)
          }
          const data = await response.json()
          setGuitarists(prev => [...prev,data])
        }
        catch(err){
          setError(err.message)
          throw err
        }
        finally{
          setLoading(false)
        }
      }
      return {guitarists,error,loading,addGuitaristFetch}
    }
  */
  

  /* const addGuitarist = async (newGuitarist) => {
    try{
      setLoading(true)
      const response = await fetch("https://jsonplaceholder.typicode.com/posts",{
        method:'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({newGuitarist}),
      })
      if (!response.ok) {
            throw new Error(`Не вдалося додати гітариста`);
          }
      const data = await response.json();
      console.log('Успішно додано:', data)
    }
    catch(err){
          setError(newGuitarist)
        }
    finally{
      setLoading(false)
    }
  };*/
  /* 
    const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchReviews = async() => {
    try{
      setLoading(true)
      const response = await fetch('https://jsonplaceholder.typicode.com/comments?postId=1')
      if(!response.ok){
        throw new Error(`failed mtf `)
      }

      const data = await response.json()
      console.log('everything ok bru')
      setReviews(data)
    }
    catch (err){
      setError(err.message)
    }
    finally{
      setLoading(false)
    }
  }

  const addReview = async(newReview) => {
    try{
      setLoading(true)
      const response = await fetch('https://jsonplaceholder.typicode.com/comments',{
        method:'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({newGuitarist}),
      })
      const data = await response.json()
      console.log(`туй є ${data}`)
      if (!response.ok){
        throw new Error(`failed bru`)
      }
      setReviews((prev) => [...prev,data])
    }
    catch(err){
      setError(err.message)
    }
    finally{
      setLoading(false)
    }
  }
    */


 /* import { useState, useEffect } from 'react';
export function useDelGuitarist(id){
    const [guitarists, setGuitarists] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'
        try{
            setLoading(true)
            setError(null)
            const deleteGuitarist = async() =>{
            const response = await fetch(`${API_URL}/api/guitarist/${id}` ,
                {method:'DELETE',
                headers:{'Content-Type':'application/json'}, 
                body:JSON.stringify({id})})
            if(!response.ok){
                throw new Error(`в тебе шосб не так з твоїм респонс статусом ${response.status}`)
            }
            const data = await response.json()
            console.log(`гітариста за вказаним ід ${id} видалено`)

        }
        }
        catch(err){
            setError(err.message)
        }
        finally{
            setLoading(false)
        }
        
    return { deleteGuitarist, loading, error }}
*/