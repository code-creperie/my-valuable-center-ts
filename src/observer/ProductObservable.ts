// src/observer/ProductObservable.ts

import { Product } from '../model/Product';
import { ProductObserver } from './ProductObserver';

export interface ProductObservable {
    addObserver(observer: ProductObserver): void;
    removeObserver(observer: ProductObserver): void;
    notifyObservers(product: Product): void;
}
