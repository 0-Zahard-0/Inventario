import axios from 'axios';

export interface Product {
    id?: string;
    name: string;
    sku: string;
    price: number;
    stock: number;
    category: string;
    status?: "In Stock" | "Low Stock" | "Out of Stock";
}

const API = axios.create({
    baseURL: "http://localhost:3000/products",
    headers: { "Content-Type": "application/json" }
});

export const ProductService = {
    getAll: async (): Promise<Product[]> => {
        const response = await API.get('');
        return response.data;
    },

    create: async (product: Product): Promise<Product | null> => {
        const response = await API.post('', product);
        return response.data;
    },

    update: async (id: string, product: Product): Promise<Product | null> => {
        const response = await API.put(`/${id}`, product);
        return response.data;
    },

    delete: async (id: string): Promise<boolean> => {
        await API.delete(`/${id}`);
        return true;
    }
};