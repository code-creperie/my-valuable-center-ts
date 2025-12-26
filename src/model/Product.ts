// src/model/Product.ts

import { Comment } from './Comment';

export class Product {
    private id: number;
    private name: string;
    private description: string;
    private price: number;
    private comments: Comment[];

    constructor(id: number, name: string, description: string, price: number, comments: Comment[]) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.price = price;
        this.comments = comments;
    }

    getId(): number { return this.id; }
    getName(): string { return this.name; }
    getDescription() : string { return this.description; }
    getPrice(): number { return this.price; }
    getComments(): Comment[] { return this.comments; }
}