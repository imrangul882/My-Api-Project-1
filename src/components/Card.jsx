  import React from 'react'

const Card = ({songs}) => {
    
   
  return (
    <div >
      {songs.map((song)=>(
        <div key={song.trackId} >
            <img src={song.artworkUrl100.replace('100x100', '500x500')} 
  alt="song" 
  style={{ width: '500px', height: '500px', borderRadius: '8px' }} />
            <h4> {song.trackName}</h4>
            <pre> {song.artistName}</pre>
            <audio src={song.previewUrl} controls/>
        </div>
      ))} 
    </div>
  )
}

export default Card