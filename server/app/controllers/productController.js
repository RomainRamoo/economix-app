import { Product } from "../models/associations.js"
import { productSchema } from "../schemas/product.js";

export const getAll = async (req, res) => {
    try {
        const products = await Product.findAll()

        res.json(products);

    } catch (error) {

        console.log("Error fetching products data:", error);
        res.status(500).json({error: "Failed to fetch products data"});

    }
}

export const createOneProduct = async (req, res) => {
    try {
        const dataProduct = productSchema.parse(req.body);
        const newProduct = await Product.create( dataProduct );
        res.status(201).json(newProduct);

    } catch (error) {
        console.error("Erreur lors de la création du produit", error);
        if (error.name === 'ZodError' || error.name === 'ValidatorError') {
            return res.status(400).json({ error: "Données du produit invalide", details: error.issues });
        }
        res.status(500).json({ message: "Erreur interne du serveur lors de la création du produit" });
        
    }
}