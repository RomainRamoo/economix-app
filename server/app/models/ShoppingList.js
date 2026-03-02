import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const ShoppingList = sequelize.define("ShoppingList", {
    name: {
    type: DataTypes.STRING,
    allowNull: false,
    },
});

export default ShoppingList;