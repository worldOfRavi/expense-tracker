import React, { useState } from 'react'

export const useFilter = (dataList, callback) => {
    const [query, setQuery] = useState("");
    // for(let data of dataList){
    //     console.log(callback(data));
    // }
    
    // below line is hard coded i.e data are being filtered based on category only, but if we use this hook somewhere else where we need to filter based on something else like title, brand, etc then this won't work so it need need to be modified which is done below using callback function which returns the property based on which the data will be filtered.
    // const filteredData = dataList.filter((data)=>data.category.toLocaleLowerCase().includes(query));
    const filteredData = dataList.filter((data)=>callback(data).toLocaleLowerCase().includes(query));
    

    return [setQuery, filteredData];
}


