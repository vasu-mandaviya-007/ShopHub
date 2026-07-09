// import React, { createContext, useContext, useState, useEffect } from 'react';
// import { getStoreSettings } from '../apis/adminApi';
// // import { getStoreSettings } from '../apis/adminApi'; // Tumhara API function


// // 1. Context Create Kiya
// const StoreSettingsContext = createContext();

// // 2. Custom Hook banaya taaki components me use karna aasan ho
// export const useStoreSettings = () => useContext(StoreSettingsContext);

// export const StoreSettingsProvider = ({ children }) => {
//     const [settings, setSettings] = useState(null);
//     const [loadingSettings, setLoadingSettings] = useState(true);

//     // Ye function DB se fresh settings layega
//     const fetchSettings = async () => {
//         setLoadingSettings(true);
//         try {
//             const data = await getStoreSettings();
//             if (data.success && data.store) {
//                 setSettings(data.store);
//                 console.log(data);

//             }
//         } catch (error) {
//             console.error("Failed to fetch global store settings:", error);
//         } finally {
//             setLoadingSettings(false);
//         }
//     };

//     // App load hote hi ek baar fetch call hogi
//     useEffect(() => {
//         fetchSettings();
//     }, []);

//     // 3. Provider return kiya jo pure app ko data dega
//     return (
//         <StoreSettingsContext.Provider value={{ settings, loadingSettings, refreshSettings: fetchSettings }}>
//             {children}
//         </StoreSettingsContext.Provider>
//     );
// };




import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { getStoreSettings } from "../apis/adminApi";

export const StoreSettingsContext = createContext(null);

export const StoreSettingsProvider = ({ children }) => {

    const [storeSettings, setStoreSettings] = useState(null);
    const [isStoreSettingsLoading, setIsStoreSettingsLoading] = useState(true);

    const loadStoreSettings = useCallback(async () => {
        setIsStoreSettingsLoading(true);
        try {
            const data = await getStoreSettings();
            if (data.success && data.store) {
                setStoreSettings(data.store);
            }
        } catch (err) {
            console.error("getStoreSettings:", err);
            // Non-fatal: formatCurrency/getShippingFee already have fallbacks
        } finally {
            setIsStoreSettingsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadStoreSettings();
    }, [loadStoreSettings]);

    const contextValue = {
        storeSettings,
        isStoreSettingsLoading,
        loadStoreSettings,
    };

    return (
        <StoreSettingsContext.Provider value={contextValue}>
            {children}
        </StoreSettingsContext.Provider>
    );
};

export const useStoreSettings = () => {
    const ctx = useContext(StoreSettingsContext);
    if (!ctx) throw new Error("useStoreSettings must be used within a StoreSettingsProvider");
    return ctx;
};