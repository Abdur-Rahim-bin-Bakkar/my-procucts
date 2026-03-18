import React from 'react';

const Card = ({ data ,modal}) => {
    // console.log(data)
    return (
        <div className='card border-1 border-success p-2 bg-amber-300'>
            <img src={data.images[0]} alt="" />
            <hr />
            <div className="card-body">
                <h3 className='card-title'>{data.title}</h3>
                <p className='line-clamp-2'>{data.description }</p>
                <p className='text-pink-400 font-bold text-2xl'>{data.category}</p>
                <button className='btn btn-primary font-bold '>${data.price}</button>
                <button className='btn btn-error ' onClick={()=>{
                    modal(data)
                }}>More About</button>
                <button className='btn btn-success' >Bay now</button>

            </div>
        </div>
    );
};

export default Card;