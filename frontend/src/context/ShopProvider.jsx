import React from "react";
import { StoreSettingsProvider } from "./StoreSettingsContext";
import { ProductProvider } from "./ProductContext";
import { AuthProvider } from "./AuthContext";
import { CartProvider } from "./CartContext";

const ShopProvider = ({ children }) => {
    return (
        <StoreSettingsProvider>
            <ProductProvider>
                <AuthProvider>
                    <CartProvider>
                        {children}
                    </CartProvider>
                </AuthProvider>
            </ProductProvider>
        </StoreSettingsProvider>
    );
};

export default ShopProvider;