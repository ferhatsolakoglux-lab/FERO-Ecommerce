import { createSlice } from "@reduxjs/toolkit";

const cartSlice=createSlice({

name:"cart",

initialState:{

    items:[]

},
reducers:{

addItem:(state,action)=>{
    const findProduct=state.items.find((item)=>
   item.id===action.payload.id
);
if(findProduct){
    findProduct.adet+=1;
}else{
state.items.push({...action.payload,adet: 1})
}
},
decreaseItem:(state,action)=>{
 
const findProduct =state.items.find((item)=>
    item.id===action.payload.id

)
if(findProduct &&findProduct.adet>1){
   findProduct.adet-=1;
    
}

},
removeItem:(state,action)=>{
state.items=state.items.filter((item)=>item.id !==action.payload.id);
}
}




})
export const {addItem,decreaseItem,removeItem}=cartSlice.actions;
export default cartSlice.reducer