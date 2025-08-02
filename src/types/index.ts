export interface Item {
    id: string;
    name: string;
    description: string;
}

export interface TransportRequest {
    id: string;
    itemId: string;
    userId: string;
    status: 'pending' | 'in-progress' | 'completed';
}