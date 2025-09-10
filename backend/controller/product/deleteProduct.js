const mongoose = require('mongoose');
const productModel = require('../../models/productModel');
const uploadProductPermission = require('../../helpers/permission');

async function deleteProductController(req, res) {
    try {
        // Check login
        if (!req.userId) {
            return res.status(401).json({
                message: "Please Login...!",
                success: false,
                error: true
            });
        }

        // Check permission
        const hasPermission = await uploadProductPermission(req.userId);
        if (!hasPermission) {
            return res.status(403).json({
                message: "Permission denied",
                success: false,
                error: true
            });
        }

        // Get product ID from body or params
        const _id = req.body._id || req.params.id;
        if (!_id || !mongoose.Types.ObjectId.isValid(_id)) {
            return res.status(400).json({
                message: "Valid Product ID is required",
                success: false,
                error: true
            });
        }

        // Delete product
        const deletedProduct = await productModel.findByIdAndDelete(_id);
        if (!deletedProduct) {
            return res.status(404).json({
                message: "Product not found",
                success: false,
                error: true
            });
        }

        res.json({
            message: "Product deleted successfully",
            success: true,
            error: false
        });

    } catch (err) {
        res.status(500).json({
            message: err.message || "Something went wrong",
            success: false,
            error: true
        });
    }
}

module.exports = deleteProductController;
