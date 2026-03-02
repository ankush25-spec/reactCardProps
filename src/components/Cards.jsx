import React from 'react'
import {Bookmark} from 'lucide-react'
const Cards = (props) => {
  return (
    <>
        <div className="cards">
          <div className="upper">
            <img src={props.img} alt="" />
            <button>Save  <Bookmark size= {15}/></button>
          </div>
          <div className="middle">
            <div className='inside-middle'>
              <h3>{props.company}</h3>
              <p>{props.date}</p>
            </div>
            <h2>{props.post}</h2>
            <div className='lower-middle'>
              <p>{props.tag1}</p>
              <p>{props.tag2}</p>
            </div>
          </div>
          <div className="lower">
            <div>
              <h2>{props.stipend}</h2>
              <p>{props.location}</p>
            </div>
            <button>Apply Now</button>
          </div>
        </div>
    </>
  )
}

export default Cards