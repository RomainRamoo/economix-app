import { Price } from "../models/associations.js"
import { priceSchema } from "../schemas/price.js";

export const getAll = async (req, res) => {
    try {
        const prices = await Price.findAll()

        res.json(prices);

    } catch (error) {

        console.log("Error fetching prices data:", error);
        res.status(500).json({error: "Failed to fetch prices data"});

    }
}

export const createOnePrice = async (req, res) => {
    try {
        const dataPrice = priceSchema.parse(req.body);
        const newPrice = await Price.create( dataPrice );
        res.status(201).json(newPrice);

    } catch (error) {
        console.error("Erreur lors de la création du prix", error);
        if (error.name === 'ZodError' || error.name === 'ValidatorError') {
            return res.status(400).json({ error: "Données du prix invalide", details: error.issues });
        }
        res.status(500).json({ message: "Erreur interne du serveur lors de la création du prix" });
        
    }
}