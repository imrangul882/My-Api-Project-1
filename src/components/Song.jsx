import axios from 'axios'
import { useState } from 'react'
import Card from './Card'

const Song = () => {
    const [songs, setSongs] = useState ([])
    const [loading, setLoading] = useState (false)
    const [search, setSearch] = useState ("")

    const fetchMusic = async () =>{
    try{
        setLoading(true)
        const res = await axios.get(`https://itunes.apple.com/search?term=${search}&limit=20&media=music&entity=song`); 
        setSongs(res.data.results)

        setLoading(false)
        
    }catch(error){
        console.log(error);
        

    }
    }
  return (
    <div>
        <div>
           <h1>My Music App</h1>
        <input type="text" 
        placeholder='search music here'
        value={search}
        onChange={(e)=>
         setSearch(e.target.value)}
          />
          <button onClick={fetchMusic}>Search</button>
          {loading && <h3>Loading......</h3> } 
        </div>
        <Card songs = {songs}/>
    </div>
  )
}

export default Song