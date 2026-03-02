import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const  Product = sequelize.define("Product", {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
});

export default Product