import Address from '../models/address.model.js';

// ── 1. GET ALL ADDRESSES ──
export const getAddresses = async (req, res) => {
    try {
        const userId = req.user.id;
        // Default addresses upar dikhenge, fir naye wale
        const addresses = await Address.find({ userId }).sort({ isDefault: -1, createdAt: -1 });
        res.status(200).json({ success: true, addresses });
    } catch (error) {
        console.error('getAddresses error:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch addresses' });
    }
};

// ── 2. ADD NEW ADDRESS ──
export const addAddress = async (req, res) => {
    try {
        const userId = req.user.id;
        const { isDefault } = req.body;

        // Agar user isko Default bana raha hai, toh pehle purane sabhi ko False kar do
        if (isDefault) {
            await Address.updateMany({ userId }, { $set: { isDefault: false } });
        }

        // Agar ye user ka pehla address hai, toh isko zabardasti default bana do
        const count = await Address.countDocuments({ userId });
        const finalIsDefault = count === 0 ? true : isDefault;

        const newAddress = new Address({
            ...req.body,
            userId,
            isDefault: finalIsDefault
        });

        await newAddress.save();
        res.status(200).json({ success: true, address: newAddress, message: 'Address saved successfully' });
    } catch (error) {
        console.error('addAddress error:', error);
        res.status(500).json({ success: false, error: 'Failed to add address' });
    }
};

// ── 3. UPDATE ADDRESS ──
export const updateAddress = async (req, res) => {
    try {
        const userId = req.user.id;
        const addressId = req.params.id;
        const { isDefault } = req.body;

        // Agar user isko update karke Default bana raha hai, purane hatao
        if (isDefault) {
            await Address.updateMany({ userId }, { $set: { isDefault: false } });
        }

        const updatedAddress = await Address.findOneAndUpdate(
            { _id: addressId, userId }, // Security: Sirf us user ka address update ho
            { $set: req.body },
            { new: true } // Update hone ke baad naya data return kare
        );

        if (!updatedAddress) {
            return res.status(404).json({ success: false, error: 'Address not found' });
        }

        res.status(200).json({ success: true, address: updatedAddress, message: 'Address updated' });
    } catch (error) {
        console.error('updateAddress error:', error);
        res.status(500).json({ success: false, error: 'Failed to update address' });
    }
};

// ── 4. DELETE ADDRESS ──
export const deleteAddress = async (req, res) => {
    try {
        const userId = req.user.id;
        const addressId = req.params.id;

        const deletedAddress = await Address.findOneAndDelete({ _id: addressId, userId });

        if (!deletedAddress) {
            return res.status(404).json({ success: false, error: 'Address not found' });
        }

        // 🚨 PRO LOGIC: Agar user ne Default address hi delete kar diya, toh uske kisi aur address ko default bana do
        if (deletedAddress.isDefault) {
            const latestAddress = await Address.findOne({ userId }).sort({ createdAt: -1 });
            if (latestAddress) {
                latestAddress.isDefault = true;
                await latestAddress.save();
            }
        }

        res.status(200).json({ success: true, message: 'Address deleted successfully' });
    } catch (error) {
        console.error('deleteAddress error:', error);
        res.status(500).json({ success: false, error: 'Failed to delete address' });
    }
};