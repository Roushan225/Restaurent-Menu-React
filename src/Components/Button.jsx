import React from 'react'

function Button({ type, onNavClick }) {
    return (
        <>
            <button className='text-xl ' onClick={() => onNavClick({ type })} >
                {type}
            </button>
        </>
    )
}

export default Button