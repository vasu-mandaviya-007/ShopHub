// import mongoose from "mongoose";

// const Cart = mongoose.model("Cart" , {
//      userId : String,
//      items : [
//           {
//                productId : String,
//                quantity : Number,
//           },
//      ],
// });

// export default Cart;


import mongoose from "mongoose";

const Cart = mongoose.model("Cart", {
     userId: String, // Agar tum chaho toh isko bhi ObjectId bana sakte ho (ref: 'User')
     items: [
          {
               productId: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Product", // 🔥 Yahan tumhare Product model ka exact naam aayega
                    required: true
               },
               quantity: {
                    type: Number,
                    default: 1
               },
          },
     ],
     appliedPromoCode: {
          type: String,
          default: null,
     }
});

export default Cart;