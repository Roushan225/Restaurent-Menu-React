import React from "react";
import './style.css'

const MenuCard = ({ menudata }) => {
    console.log(menudata);
    return (
        <>
        <section className='h-[100vh] w-[100vw] relative flex flex-wrap'>
            {menudata.map((curElem) => {
                const {id,name,category,image,description,price}=curElem;
                return (
                    
                        <div className='menucard relative  h-[70vh] w-[30vw] outline-yellow-300 rounded-2xl bg-red-100 mt-20 ml-8'>
                            <div className="flex items-center">
                                <div className='circle w-10 h-10 mt-10 rounded-full mr-10 bg-red-500 relative left-3 top-3 flex justify-center items-center'>
                                {id}
                            </div>
                            <h1 className='font-bold text-6xl relative top-8'>
                                {name}
                            </h1>
                            </div>
                            
                            <p className='relative text-l top-12'>
                                {description}
                            </p>
                            <img src={image} alt="" className="image h-74 mt-9" />
                            
                            
                            <button className='p-2 px-4 rounded-md absolute bottom-5 left-[70%] bg-red-500 text-white'>
                                {price}
                            </button>
                        </div>

                    
                )

            })}
            
        </section>
        </>
    )
}

export default MenuCard;