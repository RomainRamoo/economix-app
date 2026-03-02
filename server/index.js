import express from "express";
import { router } from "./app/routes/router.js"
import {
    sequelize,
    Product,
    Store,
    Price,
} from "./app/models/associations.js";

const app = express();
app.use(express.json());

/* TEST DB */
app.get("/sync", async (req, res) => {
    await sequelize.sync();
    res.json({ message: "DB synchronisée" });
});

/* CREATE STORE */
app.post("/stores", async (req, res) => {
    const store = await Store.create(req.body);
    res.json(store);
});

/* ADD PRICE 
app.post("/prices", async (req, res) => {
    const price = await Price.create(req.body);
    res.json(price);
});
*/

/* GET CHEAPEST STORE FOR PRODUCT 
app.get("/products/:id/cheapest", async (req, res) => {
    const prices = await Price.findAll({
    where: { ProductId: req.params.id },
    include: [Store],
    order: [["price", "ASC"]],
    limit: 1,
    });

    res.json(prices[0]);
});
*/
app.use(router)

app.listen(3000, () => console.log("Server running on port 3000"));