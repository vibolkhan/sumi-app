
import {
    DEFAULT_ACCOUNTS,
    MOCK_PRODUCTS,
    MOCK_STOCK,
    MOCK_SUPPLIERS,
    MOCK_WAREHOUSES
} from '@/constants/mockData';
import {
    Account, JournalEntry, POStatus,
    Product,
    PurchaseOrder,
    StockItem,
    Supplier,
    Warehouse
} from '@/types/dashboard';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

type DashboardContextType = {
    products: Product[];
    warehouses: Warehouse[];
    suppliers: Supplier[];
    stock: StockItem[];
    purchaseOrders: PurchaseOrder[];
    accounts: Account[];
    journalEntries: JournalEntry[];

    // Actions
    addProduct: (p: Product) => void;
    updateProduct: (p: Product) => void;
    deleteProduct: (id: string) => void;

    addWarehouse: (w: Warehouse) => void;
    addSupplier: (s: Supplier) => void;

    updateStock: (productId: string, warehouseId: string, delta: number) => void;

    createPurchaseOrder: (po: Omit<PurchaseOrder, 'id' | 'createdAt'>) => void;
    updatePOStatus: (id: string, status: POStatus) => void;
    markPOPaid: (id: string) => void;

    addAccount: (a: Account) => void;
    addJournalEntry: (je: JournalEntry) => void;

    loading: boolean;
};

const DashboardContext = createContext<DashboardContextType | null>(null);

const STORAGE_KEY = 'sumi_dashboard_data_v1';

export function DashboardProvider({ children }: { children: React.ReactNode }) {
    const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
    const [warehouses, setWarehouses] = useState<Warehouse[]>(MOCK_WAREHOUSES);
    const [suppliers, setSuppliers] = useState<Supplier[]>(MOCK_SUPPLIERS);
    const [stock, setStock] = useState<StockItem[]>(MOCK_STOCK);
    const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([]);
    const [accounts, setAccounts] = useState<Account[]>(DEFAULT_ACCOUNTS);
    const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
    const [loading, setLoading] = useState(true);

    // Load data
    useEffect(() => {
        (async () => {
            try {
                const saved = await AsyncStorage.getItem(STORAGE_KEY);
                if (saved) {
                    const data = JSON.parse(saved);
                    if (data.products) setProducts(data.products);
                    if (data.warehouses) setWarehouses(data.warehouses);
                    if (data.suppliers) setSuppliers(data.suppliers);
                    if (data.stock) setStock(data.stock);
                    if (data.purchaseOrders) setPurchaseOrders(data.purchaseOrders);
                    if (data.accounts) setAccounts(data.accounts);
                    if (data.journalEntries) setJournalEntries(data.journalEntries);
                }
            } catch (e) {
                console.error("Failed to load dashboard data", e);
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    // Save data
    useEffect(() => {
        if (loading) return;
        const data = { products, warehouses, suppliers, stock, purchaseOrders, accounts, journalEntries };
        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }, [products, warehouses, suppliers, stock, purchaseOrders, accounts, journalEntries, loading]);

    const addProduct = (p: Product) => setProducts(prev => [...prev, p]);
    const updateProduct = (p: Product) => setProducts(prev => prev.map(x => x.id === p.id ? p : x));
    const deleteProduct = (id: string) => setProducts(prev => prev.filter(x => x.id !== id));

    const addWarehouse = (w: Warehouse) => setWarehouses(prev => [...prev, w]);
    const addSupplier = (s: Supplier) => setSuppliers(prev => [...prev, s]);

    const updateStock = (productId: string, warehouseId: string, delta: number) => {
        setStock(prev => {
            const idx = prev.findIndex(x => x.productId === productId && x.warehouseId === warehouseId);
            if (idx >= 0) {
                const next = [...prev];
                next[idx] = { ...next[idx], qty: next[idx].qty + delta };
                return next;
            }
            return [...prev, { productId, warehouseId, qty: delta }];
        });
    };

    const createPurchaseOrder = (po: Omit<PurchaseOrder, 'id' | 'createdAt'>) => {
        const newPO: PurchaseOrder = {
            ...po,
            id: `PO-${Date.now()}`,
            createdAt: new Date().toISOString(),
        };
        setPurchaseOrders(prev => [newPO, ...prev]);
    };

    const updatePOStatus = (id: string, status: POStatus) => {
        setPurchaseOrders(prev => {
            const po = prev.find(x => x.id === id);
            if (!po || po.status === status) return prev;

            // Business Logic: If RECEIVED, update stock and create Journal Entry
            if (status === 'RECEIVED' && po.status !== 'RECEIVED') {
                // Assume receiving to Main Warehouse (W1) for this prototype
                po.items.forEach(item => {
                    updateStock(item.productId, 'W1', item.qty);
                });

                // Create Journal Entry
                // Debit Inventory (1100), Credit Accounts Payable (2000)
                const entry: JournalEntry = {
                    id: `JE-${Date.now()}`,
                    date: new Date().toISOString(),
                    description: `Received PO ${id}`,
                    sourceId: id,
                    lines: [
                        { accountCode: '1100', debit: po.total, credit: 0 },
                        { accountCode: '2000', debit: 0, credit: po.total },
                    ]
                };
                addJournalEntry(entry);
            }

            return prev.map(x => x.id === id ? { ...x, status } : x);
        });
    };

    const markPOPaid = (id: string) => {
        setPurchaseOrders(prev => {
            const po = prev.find(x => x.id === id);
            if (!po || po.paid) return prev;

            // Business Logic: Create Journal Entry for payment
            // Debit Accounts Payable (2000), Credit Bank (1010)
            const entry: JournalEntry = {
                id: `JE-PAY-${Date.now()}`,
                date: new Date().toISOString(),
                description: `Paid PO ${id}`,
                sourceId: id,
                lines: [
                    { accountCode: '2000', debit: po.total, credit: 0 },
                    { accountCode: '1010', debit: 0, credit: po.total },
                ]
            };
            addJournalEntry(entry);

            return prev.map(x => x.id === id ? { ...x, paid: true } : x);
        });
    };

    const addAccount = (a: Account) => setAccounts(prev => [...prev, a]);
    const addJournalEntry = (je: JournalEntry) => setJournalEntries(prev => [je, ...prev]);

    return (
        <DashboardContext.Provider value={{
            products, warehouses, suppliers, stock, purchaseOrders, accounts, journalEntries,
            addProduct, updateProduct, deleteProduct, addWarehouse, addSupplier,
            updateStock, createPurchaseOrder, updatePOStatus, markPOPaid,
            addAccount, addJournalEntry, loading
        }}>
            {children}
        </DashboardContext.Provider>
    );
}

export function useDashboard() {
    const ctx = useContext(DashboardContext);
    if (!ctx) throw new Error("useDashboard must be used within DashboardProvider");
    return ctx;
}
