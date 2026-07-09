import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { getAllProducts } from "../apis/productApi";

export const ProductContext = createContext(null);
 
export const ProductProvider = ({ children }) => {

    const [all_product, setAllProduct] = useState([]);
    const [isProductsLoading, setIsProductsLoading] = useState(true); 
    const [productsError, setProductsError] = useState(null);

    const loadAllProducts = useCallback(async () => {
        setIsProductsLoading(true);
        setProductsError(null);
        try {
            const data = await getAllProducts();
            setAllProduct(data.products);
        } catch (err) {
            console.error("getAllProduct:", err);
            setProductsError("Couldn't load products. Please refresh.");
        } finally {
            setIsProductsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadAllProducts();
    }, [loadAllProducts]);

    const contextValue = {
        all_product,
        isProductsLoading,
        productsError,
        loadAllProducts,
    };

    return (
        <ProductContext.Provider value={contextValue}>
            {children}
        </ProductContext.Provider>
    );
};

export const useProducts = () => {
    const ctx = useContext(ProductContext);
    if (!ctx) throw new Error("useProducts must be used within a ProductProvider");
    return ctx;
};