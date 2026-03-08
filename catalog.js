const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/ecommerce");

const variantSchema = new mongoose.Schema({
    sku: String,
    color: String,
    price: Number,
    stock: Number
});

const reviewSchema = new mongoose.Schema({
    userId: String,
    rating: Number,
    comment: String
});

const productSchema = new mongoose.Schema({
    name: String,
    category: String,
    variants: [variantSchema],
    reviews: [reviewSchema],
    avgRating: Number
});

const Product = mongoose.model("Product", productSchema);

async function run() {

    const product = await Product.create({
        name: "Premium Headphones",
        category: "Electronics",
        variants: [
            { sku: "HP-BL-001", color: "Black", price: 199.99, stock: 15 },
            { sku: "HP-WH-001", color: "White", price: 209.99, stock: 8 }
        ],
        reviews: [
            {
                userId: "65f4a8b7c1e6a8c1f4b8c7d1",
                rating: 5,
                comment: "Excellent sound quality"
            }
        ],
        avgRating: 5
    });

    console.log("Product inserted:", product);

}

run();