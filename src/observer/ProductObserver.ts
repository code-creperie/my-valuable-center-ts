// src/observer/ProductObserver.ts

import { Product } from '../model/Product';

export interface ProductObserver {
    onProductAdded(product: Product): void;
}
