import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const ShoppingListItem = sequelize.define("ShoppingListItem", {
    quantity: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
    },
});

export default ShoppingListItem;