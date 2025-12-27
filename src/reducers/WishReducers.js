export const WishReducers = (state,action) => {
    const {type,payload} = action;
    switch(type){
        case "ADD_TO_WISHLIST":
            return {
                ...state,
                wishlist: [...state.wishlist, payload]
            }
        case "REMOVE_FROM_WISHLIST":
            return {
                ...state,
                wishlist: state.wishlist.filter(item => item.id !== payload.id)
            }
        default:
            throw new Error("No Case Found!"); ;
    }
}