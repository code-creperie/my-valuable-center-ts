// src/view/ConsoleProductView.ts

import { Product } from '../model/Product';
import { ProductObserver } from '../observer/ProductObserver';

export class ConsoleProductView implements ProductObserver {

    displayProducts(products: Product[]): void {
        for (const product of products) {
            console.log("Name: " + product.getName());
            console.log("Price: $" + product.getPrice());
            console.log("Comments:");
            for (const comment of product.getComments()) {
                console.log("  - " + comment.getAuthor() + ": " + comment.getText());
            }
            console.log("------------------------------------");
        }
    }

    onProductAdded(product: Product): void {
        console.log("🔔 A new product was added: " + product.getName());
        console.log("Name: " + product.getName());
        console.log("Price: $" + product.getPrice());
        console.log("Comments:");
        for (const comment of product.getComments()) {
            console.log("  - " + comment.getAuthor() + ": " + comment.getText());
        }
        console.log("------------------------------------");
    }
}