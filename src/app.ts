// src/app.ts

import { ConsoleProductView } from './view/ConsoleProductView';
import { Repository } from './model/Repository';
import { ProductController } from './controller/ProductController';
import { Product } from './model/Product';
import { Comment } from './model/Comment';

const viewConsole = new ConsoleProductView();
const db = new Repository();
const controller = new ProductController(viewConsole, db);

controller.showAvailableProducts();

// Adding a new Product
const strategyLamp = new Product(6, "Strategy Lamp", "A lamp that changes brightness based on your mood.", 39.99, [
    new Comment(11, "Finally, my room adapts to my emotions!", "MoodMaster"),
    new Comment(12, "I swear it dimmed when I started debugging...", "BugHunter")
]);

controller.addNewProduct(strategyLamp);