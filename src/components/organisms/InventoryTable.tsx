import { useState, useEffect } from "react";
import { Edit2, Trash2, Search, Plus, ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import AddProductModal from "../molecules/AddProductModal";
import DeleteConfirmationModal from "../molecules/DeleteConfirmationModal";
import { ProductService, type Product } from "../../services/productService";
import { Button } from "../atoms/Button";
import { Badge } from "../atoms/Badge";

export default function InventoryTable() {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    const [sortConfig, setSortConfig] = useState<{ key: keyof Product | 'status', direction: 'asc' | 'desc' } | null>(null);

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [productToDelete, setProductToDelete] = useState<Product | null>(null);

    const loadProducts = async () => {
        setIsLoading(true);
        const data = await ProductService.getAll();
        setProducts([...data].reverse());
        setIsLoading(false);
    };

    useEffect(() => {
        const initFetch = async () => {
            try {
                await loadProducts();
            } catch (error) {
                console.error("Error al cargar productos:", error);
            }
        };
        initFetch();
    }, []);

    const processedProducts = products
        .filter((product) => {
            const term = searchTerm.toLowerCase();
            return (
                product.name.toLowerCase().includes(term) ||
                product.category.toLowerCase().includes(term) ||
                product.sku.toLowerCase().includes(term)
            );
        })
        .sort((a, b) => {
            if (!sortConfig) return 0;
            const { key, direction } = sortConfig;

            let valueA: string | number = a[key as keyof Product] ?? '';
            let valueB: string | number = b[key as keyof Product] ?? '';

            if (key === 'status') {
                const getPriority = (stock: number) => {
                    if (stock === 0) return 1;
                    if (stock <= 10) return 2;
                    return 3;
                };
                valueA = getPriority(a.stock);
                valueB = getPriority(b.stock);
            }
            else if (typeof valueA === 'string' && typeof valueB === 'string') {
                valueA = valueA.toLowerCase();
                valueB = valueB.toLowerCase();
            }

            if (valueA < valueB) return direction === 'asc' ? -1 : 1;
            if (valueA > valueB) return direction === 'asc' ? 1 : -1;
            return 0;
        });

    const requestSort = (key: keyof Product | 'status') => {
        let direction: 'asc' | 'desc' = 'asc';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const getSortIcon = (columnKey: keyof Product | 'status') => {
        if (sortConfig?.key !== columnKey) return <ArrowUpDown className="w-3 h-3 text-gray-300" />;
        return sortConfig.direction === 'asc' ? <ArrowUp className="w-3 h-3 text-indigo-600" /> : <ArrowDown className="w-3 h-3 text-indigo-600" />;
    };

    const handleCreate = () => { setEditingProduct(null); setIsFormOpen(true); };
    const handleEdit = (product: Product) => { setEditingProduct(product); setIsFormOpen(true); };
    const confirmDelete = (product: Product) => { setProductToDelete(product); };
    const executeDelete = async () => {
        if (productToDelete?.id) {
            await ProductService.delete(productToDelete.id);
            setProductToDelete(null);
            loadProducts();
        }
    };

    return (
        <>
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-gray-100 dark:border-slate-800 overflow-hidden">
                <div className="p-4 md:p-6 border-b border-gray-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="flex items-center gap-2">
                        <h3 className="text-lg font-bold text-slate-800 dark:text-white">Products List</h3>
                        {sortConfig && (
                            <button onClick={() => setSortConfig(null)} className="text-xs text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md hover:bg-indigo-100 transition-colors">
                                Reset to Recent
                            </button>
                        )}
                    </div>

                    <div className="flex items-center gap-2 w-full md:w-auto">
                        <div className="relative flex-1 md:flex-none">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input type="text" placeholder="Search..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full md:w-64 pl-10 pr-4 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white" />
                        </div>
                        <Button onClick={handleCreate} icon={Plus}>
                            <span className="hidden sm:inline">Add Product</span>
                            <span className="sm:hidden">Add</span>
                        </Button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                        <tr className="bg-gray-50/50 dark:bg-slate-800/50 text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer select-none">
                            <th onClick={() => requestSort('name')} className="px-2 py-3 md:px-6 md:py-4 whitespace-nowrap group hover:bg-gray-100 dark:hover:bg-slate-800"><div className="flex items-center gap-1">Product {getSortIcon('name')}</div></th>
                            <th onClick={() => requestSort('category')} className="hidden md:table-cell px-6 py-4 whitespace-nowrap group hover:bg-gray-100 dark:hover:bg-slate-800"><div className="flex items-center gap-1">Category {getSortIcon('category')}</div></th>
                            <th onClick={() => requestSort('price')} className="px-2 py-3 md:px-6 md:py-4 whitespace-nowrap group hover:bg-gray-100 dark:hover:bg-slate-800"><div className="flex items-center gap-1">Price {getSortIcon('price')}</div></th>
                            <th onClick={() => requestSort('stock')} className="px-1 py-3 md:px-6 md:py-4 whitespace-nowrap text-center md:text-left group hover:bg-gray-100 dark:hover:bg-slate-800"><div className="flex items-center gap-1 justify-center md:justify-start">Stock {getSortIcon('stock')}</div></th>
                            <th onClick={() => requestSort('status')} className="px-2 py-3 md:px-6 md:py-4 whitespace-nowrap group hover:bg-gray-100 dark:hover:bg-slate-800"><div className="flex items-center gap-1">Status {getSortIcon('status')}</div></th>
                            <th className="px-2 py-3 md:px-6 md:py-4 whitespace-nowrap text-right sticky right-0 bg-gray-50 dark:bg-slate-800 z-10 shadow-[-5px_0px_10px_rgba(0,0,0,0.02)] cursor-default">Actions</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-slate-800 text-xs md:text-sm">
                        {isLoading ? (
                            <tr><td colSpan={6} className="text-center py-8 text-gray-500">Loading...</td></tr>
                        ) : processedProducts.length === 0 ? (
                            <tr><td colSpan={6} className="text-center py-8 text-gray-500">No products found</td></tr>
                        ) : (
                            processedProducts.map((product) => (
                                <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/40 transition-colors">
                                    <td className="px-2 py-3 md:px-6 md:py-4 font-medium text-slate-900 dark:text-white whitespace-nowrap max-w-[100px] md:max-w-none truncate">{product.name}</td>
                                    <td className="hidden md:table-cell px-6 py-4 text-gray-500 dark:text-gray-400 whitespace-nowrap">{product.category}</td>
                                    <td className="px-2 py-3 md:px-6 md:py-4 font-bold text-slate-900 dark:text-white whitespace-nowrap">${product.price}</td>
                                    <td className="px-1 py-3 md:px-6 md:py-4 text-gray-500 dark:text-gray-400 whitespace-nowrap text-center md:text-left">{product.stock}</td>
                                    <td className="px-2 py-3 md:px-6 md:py-4 whitespace-nowrap">
                                        {product.stock > 10 ? (
                                            <Badge variant="success"><span className="md:hidden">In</span><span className="hidden md:inline">In Stock</span></Badge>
                                        ) : product.stock > 0 ? (
                                            <Badge variant="warning"><span className="md:hidden">Low</span><span className="hidden md:inline">Low Stock</span></Badge>
                                        ) : (
                                            <Badge variant="danger"><span className="md:hidden">Out</span><span className="hidden md:inline">Out of Stock</span></Badge>
                                        )}
                                    </td>
                                    <td className="px-2 py-3 md:px-6 md:py-4 text-right whitespace-nowrap sticky right-0 bg-white dark:bg-slate-900 z-10">
                                        <div className="flex justify-end gap-1 md:gap-2">
                                            <Button variant="ghost" size="icon" onClick={() => handleEdit(product)} className="text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20" icon={Edit2} />
                                            <Button variant="ghost" size="icon" onClick={() => confirmDelete(product)} className="text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20" icon={Trash2} />
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                        </tbody>
                    </table>
                </div>
            </div>
            <AddProductModal key={editingProduct ? editingProduct.id : 'new'} isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} onSuccess={loadProducts} productToEdit={editingProduct} />
            <DeleteConfirmationModal isOpen={!!productToDelete} onClose={() => setProductToDelete(null)} onConfirm={executeDelete} productName={productToDelete?.name || ''} />
        </>
    );
}
