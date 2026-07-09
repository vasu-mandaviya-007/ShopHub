// import Product from '../models/product.model.js';

// const add_product = async (req, res) => {
//      try {
//           // req.body me se 'pasted_url' bhi nikal lenge
//           const { name, category, new_price, old_price, stock, available, pasted_url } = req.body;

//           console.log(pasted_url)

//           // Basic validation
//           if (!name?.trim()) return res.status(400).json({ error: 'Product name is required.' });
//           if (!category?.trim()) return res.status(400).json({ error: 'Category is required.' });
//           if (!new_price || Number(new_price) <= 0) return res.status(400).json({ error: 'Valid price is required.' });

//           // --- IMAGE HANDLING LOGIC ---
//           let finalImageUrl = "";

//           if (req.file && req.file.path) {
//                // Case 1: User ne physical file upload ki hai (Multer + Cloudinary Storage)
//                finalImageUrl = req.file.path;
//           } else if (pasted_url && pasted_url.trim() !== "") {
//                // Case 2: User ne Image URL paste ki hai
//                try {
//                     const uploadResult = await cloudinary.uploader.upload(pasted_url.trim(), {
//                          folder: "ShopHub/products", // Same folder jo multer me diya tha
//                     });
//                     finalImageUrl = uploadResult.secure_url;
//                } catch (cloudErr) {
//                     console.error('Cloudinary URL upload failed:', cloudErr);
//                     return res.status(400).json({ error: 'Failed to process the pasted image URL. Make sure it is a valid image.' });
//                }
//           }

//           // --- ID GENERATION ---
//           let products = await Product.find({});
//           let id = products.length > 0 ? products[products.length - 1].id + 1 : 1;

//           // --- SAVE PRODUCT ---
//           const product = new Product({
//                id: id,
//                name: name.trim(),
//                category: category.trim().toLowerCase(),
//                new_price: Number(new_price),
//                old_price: Number(old_price) || Number(new_price),
//                stock: Number(stock),
//                image: finalImageUrl, // Yahan final processed image URL aayega
//                available: available !== undefined ? available : true,
//           });

//           await product.save();

//           res.status(201).json({
//                success: true,
//                message: 'Product added successfully.',
//                product,
//           });

//      } catch (err) {
//           console.error('POST /addproduct:', err);
//           res.status(500).json({ error: 'Failed to add product.' });
//      }
// };

// const update_product = async (req, res) => {
//      try {
//           const productId = Number(req.params.id);

//           const { name, category, new_price, old_price, stock, available } = req.body;

//           // Build update object
//           const updates = {};
//           if (name !== undefined) updates.name = name.trim();
//           if (category !== undefined) updates.category = category.trim().toLowerCase();
//           if (new_price !== undefined) updates.new_price = Number(new_price);
//           if (old_price !== undefined) updates.old_price = Number(old_price);
//           if (stock !== undefined) updates.stock = Number(stock);
//           if (available !== undefined) updates.available = available;


//           if (req.file && req.file.path) {
//                updates.image = req.file.path; // Ye Cloudinary ka direct secure_url hai
//           }


//           if (Object.keys(updates).length === 0) {
//                return res.status(400).json({ error: 'No fields to update.' });
//           }

//           const updated = await Product.findOneAndUpdate(
//                { id: productId },
//                { $set: updates },
//                { new: true, runValidators: true }
//           );

//           if (!updated) return res.status(404).json({ error: 'Product not found.' });

//           res.json({
//                success: true,
//                message: 'Product updated successfully.',
//                product: updated,
//           });
//      } catch (err) {
//           console.error('PUT /update/:id:', err);
//           res.status(500).json({ error: 'Failed to update product.' });
//      }
// };

// const delete_product = async (req, res) => {

//      try {

//           const productId = Number(req.params.id);

//           const product = await Product.findOne({ id: productId });

//           if (!product) {
//                return res.status(404).json({ error: 'Product not found.' });
//           }

//           if (product.image && product.image.includes('cloudinary.com')) {
//                try {
//                     // URL se public_id nikalne ka tarika:
//                     // URL: https://res.cloudinary.com/cloud_name/image/upload/v12345/shopix_products/abcde.jpg
//                     const urlParts = product.image.split('/');
//                     const fileNameWithExt = urlParts.pop(); // Isse milega "abcde.jpg"
//                     const fileName = fileNameWithExt.split('.')[0]; // Isse extension hatega -> "abcde"
//                     const folderName = urlParts.pop(); // Isse folder ka naam milega -> "shopix_products"

//                     const publicId = `${folderName}/${fileName}`; // Final: "shopix_products/abcde"

//                     // Cloudinary se permanently delete karo 
//                     await cloudinary.uploader.destroy(publicId);
//                     console.log(`Cloudinary image deleted: ${publicId}`);
//                } catch (cloudErr) {
//                     // Agar Cloudinary pe delete fail bhi ho, toh loop break na ho, hum log kar lenge
//                     console.error('Failed to delete image from Cloudinary:', cloudErr);
//                }
//           }

//           const deleted = await Product.findOneAndDelete({ id: productId });

//           if (!deleted) return res.status(404).json({ error: 'Product not found.' });

//           res.json({
//                success: true,
//                message: `Product "${deleted.name}" deleted successfully.`,
//           });

//      } catch (err) {

//           console.error('DELETE /delete/:id:', err);
//           res.status(500).json({ error: 'Failed to delete product.' });

//      }

// };



// const allproducts = async (req, res) => {
//      try {
//           // const products = await Product.find({ available: true });
//           const products = await Product.find().sort({ id: 1 });

//           res.status(200).json({
//                success: true,
//                products
//           });
//      } catch (error) {
//           console.error("allproducts error:", error);

//           res.status(500).json({
//                success: false,
//                error: "Server error"
//           });
//      }
// };

// const popularinwomen = async (req, res) => {
//      try {
//           let product = await Product.find({ category: "womens" }).limit(4);
//           res.status(200).json(product);
//      } catch (error) {
//           console.error('popularinwomen error:', error);
//           res.status(500).json({ success: false, error: 'Server error' });
//      }
// };

// const newcollections = async (req, res) => {
//      try {
//           const { category } = req.query;
//           const filter = {};
//           if (category && category !== 'all') {
//                filter.category = category.toLowerCase();
//           }

//           const limit = category && category !== 'all' ? 8 : 40;
//           const products = await Product.find(filter).sort({ _id: -1 }).limit(limit);

//           res.status(200).json(products);
//      } catch (error) {
//           console.error('newcollections error:', error);
//           res.status(500).json({ success: false, error: 'Server error fetching new collections' });
//      }
// };

// const singleproduct = async (req, res) => {
//      try {
//           let productid = req.params.productId;
//           let product = await Product.findOne({ id: productid });

//           if (!product) {
//                return res.status(404).json({ success: false, error: "Product not found" });
//           }
//           res.status(200).json(product);
//      } catch (error) {
//           console.error('singleproduct error:', error);
//           res.status(500).json({ success: false, error: 'Server error' });
//      }
// };

// export { add_product, update_product, delete_product, singleproduct, allproducts, popularinwomen, newcollections };





import Product from '../models/product.model.js';
import cloudinary from '../config/cloudinary.js';
import mongoose from 'mongoose'; 


// =================> ADD PRODUCT <================= //
const add_product = async (req, res) => {
     try {
          const { name, category, new_price, old_price, stock, available, pasted_url } = req.body;

          // Basic validation
          if (!name?.trim()) return res.status(400).json({ success: false, error: 'Product name is required.' });
          if (!category?.trim()) return res.status(400).json({ success: false, error: 'Category is required.' });
          if (!new_price || Number(new_price) <= 0) return res.status(400).json({ success: false, error: 'Valid price is required.' });

          // --- IMAGE HANDLING LOGIC ---
          let finalImageUrl = "";

          if (req.file && req.file.path) {
               // Case 1: Physical file upload (Multer + Cloudinary Storage)
               finalImageUrl = req.file.path;
          } else if (pasted_url && pasted_url.trim() !== "") {
               // Case 2: Image URL paste
               try {
                    const uploadResult = await cloudinary.uploader.upload(pasted_url.trim(), {
                         folder: "ShopHub/products",
                    });
                    finalImageUrl = uploadResult.secure_url;
               } catch (cloudErr) {
                    console.error('Cloudinary URL upload failed:', cloudErr);
                    return res.status(400).json({ success: false, error: 'Failed to process pasted image URL. Ensure it is valid.' });
               }
          }

          // --- 🚨 PRO ID GENERATION (Fix for delete crash) ---
          // Sabse highest ID wala product dhoondho aur usme +1 karo
          const lastProduct = await Product.findOne().sort({ id: -1 });
          const id = lastProduct ? lastProduct.id + 1 : 1;

          // --- SAVE PRODUCT ---
          const product = new Product({
               id: id,
               name: name.trim(),
               category: category.trim().toLowerCase(),
               new_price: Number(new_price),
               old_price: Number(old_price) || Number(new_price),
               stock: Number(stock) || 0,
               image: finalImageUrl,
               available: available !== undefined ? available : true,
          });

          await product.save();

          res.status(201).json({
               success: true,
               message: 'Product added successfully.',
               product,
          });

     } catch (err) {
          console.error('POST /addproduct Error:', err);
          res.status(500).json({ success: false, error: 'Internal server error while adding product.' });
     }
};

// =================> UPDATE PRODUCT <================= //
const update_product = async (req, res) => {
     try {
          const productId = Number(req.params.id);
          if (isNaN(productId)) return res.status(400).json({ success: false, error: 'Invalid Product ID format.' });

          const { name, category, new_price, old_price, stock, available, pasted_url } = req.body;

          // Build update object
          const updates = {};
          if (name !== undefined) updates.name = name.trim();
          if (category !== undefined) updates.category = category.trim().toLowerCase();
          if (new_price !== undefined) updates.new_price = Number(new_price);
          if (old_price !== undefined) updates.old_price = Number(old_price);
          if (stock !== undefined) updates.stock = Number(stock);
          if (available !== undefined) updates.available = available;

          // --- 🚨 IMAGE HANDLING FOR UPDATE (Fix) ---
          if (req.file && req.file.path) {
               updates.image = req.file.path;
          } else if (pasted_url && pasted_url.trim() !== "") {
               try {
                    const uploadResult = await cloudinary.uploader.upload(pasted_url.trim(), {
                         folder: "ShopHub/products",
                    });
                    updates.image = uploadResult.secure_url;
               } catch (cloudErr) {
                    console.error('Cloudinary Update upload failed:', cloudErr);
                    return res.status(400).json({ success: false, error: 'Failed to process pasted image URL.' });
               }
          }

          if (Object.keys(updates).length === 0) {
               return res.status(400).json({ success: false, error: 'No fields provided to update.' });
          }

          const updated = await Product.findOneAndUpdate(
               { id: productId },
               { $set: updates },
               { new: true, runValidators: true }
          );

          if (!updated) return res.status(404).json({ success: false, error: 'Product not found.' });

          res.json({
               success: true,
               message: 'Product updated successfully.',
               product: updated,
          });
     } catch (err) {
          console.error('PUT /update/:id Error:', err);
          res.status(500).json({ success: false, error: 'Failed to update product.' });
     }
};

// =================> DELETE PRODUCT <================= //
const delete_product = async (req, res) => {
     try {
          const productId = Number(req.params.id);
          if (isNaN(productId)) return res.status(400).json({ success: false, error: 'Invalid Product ID format.' });

          const product = await Product.findOne({ id: productId });

          if (!product) {
               return res.status(404).json({ success: false, error: 'Product not found.' });
          }

          if (product.image && product.image.includes('cloudinary.com')) {
               try {
                    const urlParts = product.image.split('/');
                    const fileNameWithExt = urlParts.pop();
                    const fileName = fileNameWithExt.split('.')[0];
                    const folderName = urlParts.pop();

                    const publicId = `${folderName}/${fileName}`;

                    await cloudinary.uploader.destroy(publicId);
                    console.log(`Cloudinary image deleted: ${publicId}`);
               } catch (cloudErr) {
                    console.error('Failed to delete image from Cloudinary:', cloudErr);
               }
          }

          await Product.findOneAndDelete({ id: productId });

          res.json({
               success: true,
               message: `Product "${product.name}" deleted successfully.`,
          });

     } catch (err) {
          console.error('DELETE /delete/:id Error:', err);
          res.status(500).json({ success: false, error: 'Failed to delete product.' });
     }
};

// =================> GET ALL PRODUCTS <================= //
const allproducts = async (req, res) => {
     try {
          const products = await Product.find().sort({ id: 1 });

          res.status(200).json({
               success: true,
               products
          });
     } catch (error) {
          console.error("allproducts error:", error);
          res.status(500).json({ success: false, error: "Server error fetching all products" });
     }
};

// =================> POPULAR IN WOMEN <================= //
const popularinwomen = async (req, res) => {
     try {
          let products = await Product.find({ category: "womens" }).limit(4);
          res.status(200).json(products);
     } catch (error) {
          console.error('popularinwomen error:', error);
          res.status(500).json({ success: false, error: 'Server error fetching popular products' });
     }
};

// =================> NEW COLLECTIONS <================= //
const newcollections = async (req, res) => {
     try {
          const { category } = req.query;
          const filter = {};

          if (category && category !== 'all') {
               filter.category = category.toLowerCase();
          }

          const limit = category && category !== 'all' ? 8 : 40;
          const products = await Product.find(filter).sort({ _id: -1 }).limit(limit);

          res.status(200).json(products);
     } catch (error) {
          console.error('newcollections error:', error);
          res.status(500).json({ success: false, error: 'Server error fetching new collections' });
     }
};

// =================> SINGLE PRODUCT <================= //

const singleproduct = async (req, res) => {

     try {

          // req.params se id normally string me aati hai
          const productId = req.params.productId;

          // 1. Validation: Check if it's a valid MongoDB ObjectId
          // Ye server ko crash hone se rokega agar frontend koi ajeeb string bhej de
          if (!mongoose.isValidObjectId(productId)) {
               return res.status(400).json({ success: false, error: "Invalid product ID format" });
          }

          // 2. Use findById (Faster than findOne)
          // .select('-__v') lagane se MongoDB ka internal versioning field frontend par nahi jayega
          const product = await Product.findById(productId).select('-__v');

          if (!product) {
               return res.status(404).json({ success: false, error: "Product not found" });
          }

          // 3. Standard Response Format (Consistency ke liye success: true add kiya hai)
          return res.status(200).json({ success: true, product });

     } catch (error) {
          console.error('singleproduct error:', error);
          return res.status(500).json({ success: false, error: 'Server error fetching product details' });
     }
};



export { add_product, update_product, delete_product, singleproduct, allproducts, popularinwomen, newcollections };