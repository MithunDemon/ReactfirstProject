import React from 'react'
import {Bookmark, TextAlignCenter} from 'lucide-react'

const Card = (props) => {
  return ( <div className="card">
        <div className="top">
            <img src={props.logo} alt="" />
<button>save <Bookmark size={12} col/></button>
        </div>
        <div className="center">
          <h3>{props.company}<span>{props.days}</span></h3>
          <h2>{props.role}</h2>
          <div className='centerin'>
            <h4>{props.type}</h4>

            <h4>{props.level}</h4>
          </div>

        </div>
        
        <div className="bottom">
          
          <div>
            
            <h3>{props.salary}</h3>
            <p>{props.location}</p>
            
          </div>
          <button>Apply Now</button>
          
        </div>
      </div>


    )
}

export default Card
