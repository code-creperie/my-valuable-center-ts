// src/controller/ProductController.ts
import { Product } from '../model/Product';
import { ConsoleProductView } from '../view/ConsoleProductView';
import { Repository } from '../model/Repository';
import { ProductObserver } from '../observer/ProductObserver';

export class ProductController {
    private view: ConsoleProductView;
    private db: Repository;

    constructor(view: ConsoleProductView, db: Repository) {
        this.view = view;
        this.db = db;
        
        // Register the view as an observer if it implements ProductObserver
        if (this.isProductObserver(view)) {
            db.addObserver(view);
        }
    }

    // Type guard to check if an object implements ProductObserver
    private isProductObserver(obj: any): obj is ProductObserver {
        return typeof obj.onProductAdded === 'function';
    }

    showAvailableProducts(): void {
        const products: Product[] = this.db.getProducts();
        if (products.length > 0) {
            this.view.displayProducts(products);
        }
    }

    addNewProduct(p: Product): void {
        this.db.addProduct(p);
    }
}