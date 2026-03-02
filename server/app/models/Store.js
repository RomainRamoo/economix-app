import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const Store = sequelize.define("Store", {
    name: {
    type: DataTypes.STRING,
    allowNull: false,
    },
    city: DataTypes.STRING,
    isFavorite: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    },
});

export default Store;