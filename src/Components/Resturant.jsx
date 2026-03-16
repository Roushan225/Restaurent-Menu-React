import React, { useState } from "react";
import Menu from "./menuApi"
import Menucard from "./menuCard"
import Navbar from "./Navbar";

const category = Menu.map((curr) => {
    return curr.category;
})
console.log(category);


const Resturant = () => {
    const [menudata, setMenuData] = useState(Menu);

    const filterPrice=(price)=>{
        console.log(price);
        
        const priceRange=Menu.filter((curElem)=>{
            return curElem.cost<=price
        })
        setMenuData(priceRange);
    }


    const search = (search) => {
        if (search === "" ) {
            setMenuData(Menu)
        }
        else {
            const searchitem = Menu.filter((curElem) => {
                
                
                return (curElem.category.toLowerCase()=== search || curElem.name.toLowerCase()=== search);
            })
            setMenuData(searchitem);
        }
    }


    const filterList = (category) => {

        const updatedList = Menu.filter((curElem) => {
            return curElem.category === category;
        });
        setMenuData(updatedList);
    }
    const all = (curr) => {
        if (curr === "All") {
            setMenuData(Menu);
        }

    }

    return (
        <>
            <Navbar onNavClick={filterList} search={search} all={all} filterPrice={filterPrice} />
            <Menucard menudata={menudata} />


        </>
    )
}

export default Resturant