import { useState } from "react";
import { X as CloseIcon } from "lucide-react";
import { ProductService } from "../../services/productService";
import type { Product } from "../../services/productService";
import { Button } from "../atoms/Button";
import { Input } from "../atoms/Input";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    productToEdit?: Product | null;
}

export default function AddProductModal({ isOpen, onClose, onSuccess, productToEdit }: ModalProps) {
    const [isSaving, setIsSaving] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSaving(true);

        const formData = new FormData(e.currentTarget);
        const productData = {
            name: formData.get("name") as string,
            sku: formData.get("sku") as string,
            price: Number(formData.get("price")),
            stock: Number(formData.get("stock")),
            category: formData.get("category") as string,
        };

        let result;
        if (productToEdit && productToEdit.id) {
            result = await ProductService.update(productToEdit.id, productData);
        } else {
            result = await ProductService.create(productData);
        }

        setIsSaving(false);

        if (result) {
            onSuccess();
            onClose();
        } else {
            alert("Error saving product");
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-2xl shadow-2xl border border-gray-100 dark:border-slate-800 overflow-hidden">
                <div className="p-6 border-b border-gray-100 dark:border-slate-800 flex justify-between items-center">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                        {productToEdit ? "Edit Product" : "Add New Product"}
                    </h3>
                    <button onClick={onClose}><CloseIcon className="w-5 h-5 text-gray-500" /></button>
                </div>

                <form className="p-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-2 gap-6">
                        <Input
                            label="Product Name"
                            name="name"
                            defaultValue={productToEdit?.name}
                            required
                        />
                        <Input
                            label="SKU"
                            name="sku"
                            defaultValue={productToEdit?.sku}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <Input
                            label="Price ($)"
                            name="price"
                            type="number"
                            step="0.01"
                            defaultValue={productToEdit?.price}
                            required
                        />
                        <Input
                            label="Stock"
                            name="stock"
                            type="number"
                            defaultValue={productToEdit?.stock}
                            required
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">Category</label>
                        <select name="category" defaultValue={productToEdit?.category} required className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 bg-white dark:bg-slate-800 outline-none dark:text-white transition-all">
                            <option value="">Select category...</option>
                            <option value="Electronics">Electronics</option>
                            <option value="Audio">Audio</option>
                            <option value="Monitors">Monitors</option>
                            <option value="Peripherals">Peripherals</option>
                        </select>
                    </div>

                    <div className="flex gap-4 pt-4 border-t border-gray-100 dark:border-slate-800">
                        <Button type="submit" isLoading={isSaving} className="flex-1" size="lg">
                            {productToEdit ? "Save Changes" : "Save Product"}
                        </Button>
                        <Button type="button" variant="secondary" onClick={onClose} className="flex-1" size="lg">
                            Cancel
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
