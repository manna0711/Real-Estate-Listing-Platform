const Property = require('../models/Property');
const fs = require('fs');
const path = require('path');

// Helper to delete images from disk
const deleteImages = (images) => {
    if (!images) return;
    images.forEach(imgPath => {
        const fullPath = path.join(__dirname, '..', imgPath);
        if (fs.existsSync(fullPath)) {
            fs.unlinkSync(fullPath);
        }
    });
};


class PropertyController {

    // Create property (agent/admin only)
    async createProperty(req, res) {
        try {
            const { title, description, price, listingType, location, type, bhk } = req.body;
            const images = req.files ? req.files.map(file => `uploads/properties/${file.filename}`) : [];
            const property = new Property({
                title,
                description,
                price,
                listingType,
                location,
                type,
                bhk,
                images,
                listedBy: req.user._id,
                approvalStatus: 'pending', // Set to pending on creation
                rejectionReason: ''
            });
            await property.save();
            res.status(201).json(property);
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };

    // ===================== FILTER SECTION (Aggregation) =====================
    async getProperties(req, res) {
        try {
            const { location, type, listingType, minPrice, maxPrice, bhk, page = 1, limit = 10 } = req.query;
            const pipeline = [];

            // Filtering
            if (location) pipeline.push({ $match: { location } });
            if (type) pipeline.push({ $match: { type } });
            if (listingType) pipeline.push({ $match: { listingType } });
            if (bhk) pipeline.push({ $match: { bhk: Number(bhk) } });
            if (minPrice || maxPrice) {
                const priceFilter = {};
                if (minPrice) priceFilter.$gte = Number(minPrice);
                if (maxPrice) priceFilter.$lte = Number(maxPrice);
                pipeline.push({ $match: { price: priceFilter } });
            }

            // Only show approved properties to buyers/public (not admin/agent)
            if (!req.user || req.user.role === 'buyer') {
                pipeline.push({ $match: { approvalStatus: 'approved' } });
            }

            // Populate listedBy (agent info)
            pipeline.push({
                $lookup: {
                    from: 'users',
                    localField: 'listedBy',
                    foreignField: '_id',
                    as: 'listedBy'
                }
            });
            pipeline.push({ $unwind: '$listedBy' });

            // Sorting (latest first)
            pipeline.push({ $sort: { createdAt: -1 } });

            // Pagination
            pipeline.push({ $skip: (Number(page) - 1) * Number(limit) });
            pipeline.push({ $limit: Number(limit) });

            const properties = await Property.aggregate(pipeline);
            res.json(properties);
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };
    // ===================== END FILTER SECTION =====================

    // Get single property by ID
    async getPropertyById(req, res) {
        try {
            const property = await Property.findById(req.params.id).populate('listedBy', 'name email role');
            if (!property) return res.status(404).json({ message: 'Property not found' });
            res.json(property);
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };

    // Update property (agent can update own, admin can update any)
    async updateProperty(req, res) {
        try {
            const property = await Property.findById(req.params.id);
            if (!property) return res.status(404).json({ message: 'Property not found' });

            // Only admin or owner agent can update
            if (req.user.role !== 'admin' && property.listedBy.toString() !== req.user._id.toString()) {
                return res.status(403).json({ message: 'Forbidden' });
            }

            // Parse existingImages from form-data (may be string or array)
            let existingImages = req.body['existingImages[]'] || req.body.existingImages || [];
            if (typeof existingImages === 'string') {
                existingImages = [existingImages];
            }

            // Find images to delete (those in property.images but not in existingImages)
            const imagesToDelete = property.images.filter(img => !existingImages.includes(img));
            deleteImages(imagesToDelete);

            // Build new images array: keep existingImages, add new uploads
            let updatedImages = [...existingImages];
            if (req.files && req.files.length > 0) {
                const newImages = req.files.map(file => `uploads/properties/${file.filename}`);
                updatedImages = updatedImages.concat(newImages);
            }
            property.images = updatedImages;

            // Update other fields
            const { title, description, price, listingType, location, type, bhk } = req.body;
            if (title) property.title = title;
            if (description) property.description = description;
            if (price) property.price = price;
            if (listingType) property.listingType = listingType;
            if (location) property.location = location;
            if (type) property.type = type;
            if (bhk) property.bhk = bhk;

            await property.save();
            res.json(property);
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };

    // Delete property (agent can delete own, admin can delete any)
    async deleteProperty(req, res) {
        try {
            const property = await Property.findById(req.params.id);
            if (!property) return res.status(404).json({ message: 'Property not found' });

            // Only admin or owner agent can delete
            if (req.user.role !== 'admin' && property.listedBy.toString() !== req.user._id.toString()) {
                return res.status(403).json({ message: 'Forbidden' });
            }

            // Delete images from disk
            deleteImages(property.images);

            await property.deleteOne();
            res.json({ message: 'Property deleted' });
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };
}


module.exports = new PropertyController();