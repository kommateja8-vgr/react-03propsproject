import React from 'react';
import { Bookmark } from 'lucide-react';

export default function Cards(props) {

    return (
        <div className='card'>
            <div className="top">
                <img
                    src={props.elem.logo}
                    alt={props.elem.company}
                />

                <button>
                    Save <Bookmark size={13} />
                </button>
            </div>

            <div className="center">
                <h3>
                    {props.elem.company}
                    <span>{props.elem.posted}</span>
                </h3>

                <h2>{props.elem.post}</h2>

                <div>
                    <h4>{props.elem.tag1}</h4>
                    <h4>{props.elem.tag2}</h4>
                </div>
            </div>

            <div className="bottom">
                <div>
                    <h3>${props.elem.pay}/hr</h3>
                    <p>{props.elem.location}</p>
                </div>

                <button>Apply Now</button>
            </div>
        </div>
    );
}