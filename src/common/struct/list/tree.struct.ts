export class Tree<T> {
    root: TreeNode<T>;
    constructor(data: T) {
        this.root = new TreeNode(data, null);
    }

    addNode(data: T) : TreeNode<T> {
        const node = new TreeNode(data, this.root);
        this.root.addChild(node);
        return node;
    }
}

export class TreeNode<T> {
    data: T;
    parent: TreeNode<T> | null;
    children: TreeNode<T>[];
    constructor(data: T, parent: TreeNode<T> | null) {
        this.data = data;
        this.parent = parent;
        this.children = [];
    }
    
    addChild(child: TreeNode<T>) {
        this.children.push(child);
    }

    removeChild(child: TreeNode<T>) {
        this.children = this.children.filter(c => c !== child);
    }

    getChildren() {
        return this.children;
    }
    
    getParent() {
        return this.parent;
    }
}