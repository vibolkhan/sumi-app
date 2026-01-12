
export type Product = {
    id: string;
    name: string;
    price: number;
    imageUri?: string | null;
    barcode: string;
};

export type Warehouse = {
    id: string;
    name: string;
    location?: string;
};

export type Supplier = {
    id: string;
    name: string;
    email?: string;
    phone?: string;
    address?: string;
};

export type StockItem = {
    productId: string;
    warehouseId: string;
    qty: number;
};

export type POStatus = 'DRAFT' | 'CONFIRMED' | 'RECEIVED' | 'CANCELLED';
export type PaymentType = 'BANK' | 'CASH_ON_DELIVERY';

export type POItem = {
    productId: string;
    qty: number;
    unitPrice: number;
    subtotal: number;
};

export type PurchaseOrder = {
    id: string;
    supplierId?: string;
    items: POItem[];
    status: POStatus;
    deliveryAddress: string;
    deliveryDate: string;
    paymentType: PaymentType;
    subtotal: number;
    total: number;
    createdAt: string;
    paid?: boolean;
};

export type AccountType = 'ASSET' | 'LIABILITY' | 'EQUITY' | 'INCOME' | 'EXPENSE';

export type Account = {
    code: string;
    name: string;
    type: AccountType;
};

export type JournalEntryLine = {
    accountCode: string;
    debit: number;
    credit: number;
};

export type JournalEntry = {
    id: string;
    date: string;
    description: string;
    lines: JournalEntryLine[];
    sourceId?: string; // e.g. PO ID
};
