export interface Product {
    id?: string;
    name: string;
    sku: string;
    price: number;
    stock: number;
    category: string;
    status?: "In Stock" | "Low Stock" | "Out of Stock";
}

const API_URL = "http://localhost:3000/products";

export const ProductService = {
    getAll: async (): Promise<Product[]> => {
        try {
            const response = await fetch(API_URL);
            if (!response.ok) return [];
            return await response.json();
        } catch (error) {
            return [];
        }
    },

    create: async (product: Product): Promise<Product | null> => {
        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(product),
            });
            if (!response.ok) return null;
            return await response.json();
        } catch (error) {
            return null;
        }
    },

    update: async (id: string, product: Product): Promise<Product | null> => {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(product),
            });
            if (!response.ok) return null;
            return await response.json();
        } catch (error) {
            return null;
        }
    },

    delete: async (id: string): Promise<boolean> => {
        try {
            await fetch(`${API_URL}/${id}`, { method: "DELETE" });
            return true;
        } catch (error) {
            return false;
        }
    }
};