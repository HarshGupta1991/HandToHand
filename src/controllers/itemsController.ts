class ItemsController {
    private items: { id: number; name: string; description: string }[] = [];
    private currentId: number = 1;

    getItems(req: any, res: any) {
        res.json(this.items);
    }

    addItem(req: any, res: any) {
        const { name, description } = req.body;
        const newItem = { id: this.currentId++, name, description };
        this.items.push(newItem);
        res.status(201).json(newItem);
    }

    deleteItem(req: any, res: any) {
        const { id } = req.params;
        this.items = this.items.filter(item => item.id !== parseInt(id));
        res.status(204).send();
    }
}

export default ItemsController;