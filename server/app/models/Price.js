import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const Price = sequelize.define("Price", {
    price: {
    type: DataTypes.FLOAT,
    allowNull: false,
    },
    date: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    },
});

export default Price;