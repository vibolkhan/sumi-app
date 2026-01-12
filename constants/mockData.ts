
import { Account, Product, StockItem, Supplier, Warehouse } from "@/types/dashboard";

export const MOCK_PRODUCTS: Product[] = [
    { id: '1', name: 'Premium Coffee Beans', price: 25.00, barcode: '8851234567890', imageUri: 'https://picsum.photos/seed/coffee/400/300' },
    { id: '2', name: 'Organic Green Tea', price: 15.00, barcode: '8851234567891', imageUri: 'https://picsum.photos/seed/tea/400/300' },
    { id: '3', name: 'Artisan Chocolate Bar', price: 8.50, barcode: '8851234567892', imageUri: 'https://picsum.photos/seed/choco/400/300' },
    { id: '4', name: 'Cold Brew Bottle', price: 12.00, barcode: '8851234567893', imageUri: 'https://picsum.photos/seed/coldbrew/400/300' },
];

export const MOCK_WAREHOUSES: Warehouse[] = [
    { id: 'W1', name: 'Main Warehouse', location: 'Downtown' },
    { id: 'W2', name: 'Sub Warehouse', location: 'Industrial Zone' },
];

export const MOCK_SUPPLIERS: Supplier[] = [
    { id: 'S1', name: 'Global Foods Inc.', email: 'sales@globalfoods.com', phone: '+123456789', address: '123 Supply Ave' },
    { id: 'S2', name: 'Eco Harvest Ltd.', email: 'hello@ecoharvest.com', phone: '+987654321', address: '45 Green St' },
];

export const MOCK_STOCK: StockItem[] = [
    { productId: '1', warehouseId: 'W1', qty: 150 },
    { productId: '2', warehouseId: 'W1', qty: 200 },
    { productId: '3', warehouseId: 'W2', qty: 50 },
];

export const DEFAULT_ACCOUNTS: Account[] = [
    { code: '1000', name: 'Cash', type: 'ASSET' },
    { code: '1010', name: 'Bank', type: 'ASSET' },
    { code: '1100', name: 'Inventory', type: 'ASSET' },
    { code: '2000', name: 'Accounts Payable', type: 'LIABILITY' },
    { code: '3000', name: 'Equity', type: 'EQUITY' },
    { code: '4000', name: 'Sales Revenue', type: 'INCOME' },
    { code: '5000', name: 'Cost of Goods Sold', type: 'EXPENSE' },
    { code: '6000', name: 'Operating Expenses', type: 'EXPENSE' },
];
