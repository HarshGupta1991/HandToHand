export class Transport {
    id: string;
    itemId: string;
    userId: string;
    status: string;

    constructor(id: string, itemId: string, userId: string, status: string) {
        this.id = id;
        this.itemId = itemId;
        this.userId = userId;
        this.status = status;
    }
}