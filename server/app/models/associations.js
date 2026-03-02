import sequelize from "../db.js";
import Product from "./product.js";
import Store from "./Store.js";
import Price from "./Price.js";
import ShoppingList from "./ShoppingList.js";
import ShoppingListItem from "./ShoppingListItem.js";

//
// RELATIONS PRODUITS / MAGASINS / PRIX
//

Product.belongsToMany(Store, { through: Price });
Store.belongsToMany(Product, { through: Price });

Price.belongsTo(Product);
Price.belongsTo(Store);

//
// LISTES DE COURSES
//

ShoppingList.belongsToMany(Product, { through: ShoppingListItem });
Product.belongsToMany(ShoppingList, { through: ShoppingListItem });

ShoppingListItem.belongsTo(Product);
ShoppingListItem.belongsTo(ShoppingList);

export {
    sequelize,
    Product,
    Store,
    Price,
    ShoppingList,
    ShoppingListItem,
};