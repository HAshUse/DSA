class Node {
    constructor(data) {
        this.data = data;
        this.prev = null,
            this.next = null
    }
}
class DoubleLinkedList {
    constructor() {
        this.head = null,
            this.tail = null
            // this.size = 0

    }
    insertAtHead(data) {
        const newNode = new Node(data);
        if (!this.head) {
            this.head = this.tail = newNode;
        } else {
            newNode.next = this.head,
                this.head.prev = newNode;
            this.head = newNode
        }
        
    }
    insertAtTail(data) {
        const newNode = new Node(data);
        if (!this.tail) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.tail.next = newNode;
            newNode.prev = this.tail;
            this.tail = newNode;
        }
    }

    getLength() {
        let count = 0;
        let current = this.head;
        while (current) {
            count++;
            current = current.next;
        }
        return count;
    }
    insertAtPosition(data, index) {
        let length = this.getLength()
        if (index < 0 || index > length + 1) {
            console.log("Invalid Insertion");
            return;
        }
        if (index === 0) {
            return this.insertAtHead(data);
        }

        if(index === length) {
            return this.insertAtTail(data);
        }
        const newNode = new Node(data)
        let current = this.head;

        for(let i=0;i<index-1;i++) {
            current = current.next;
        }
        newNode.next = current.next;
        current.next.prev = newNode;
        newNode.prev = current;
        current.next = newNode;
    }
    traverseForward() {
        
    }
    traverseBackbward() {
        
    }

    
    printList() {
        let forward = [];
        let current = this.head;
        while(current) {
            forward.push(current.data);
            current = current.next;
        }
        
        let backward = [];
        let temp = this.tail;
        while(current) {
            backward.push(temp.data);
            temp = temp.prev;
        }
        
        console.log("Forward:",forward.join(" <-> "))
        console.log("Backward:",backward.join(" <-> "))
    }
}

const list = new DoubleLinkedList();

list.insertAtHead(10);
list.insertAtTail(30);
list.insertAtTail(50);
list.insertAtPosition(20,1);
list.insertAtPosition(25,2);

list.printList()


// Output:
// null <-> 10 <-> 20 <-> 25 <-> 30 <-> 50 <-> null