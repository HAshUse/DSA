// linked list deletion at position

class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedList {
    constructor(data) {
        this.head = null;
        this.tail = null;
    }
    insertAtHead(data) {
        let newNode = new Node(data);
        newNode.next = this.head;
        this.head = newNode;
        if (!this.tail) this.tail = newNode;
    }
    insertAtTail(data) {
        let newNode = new Node(data)
        if(!this.head) {
            this.head = newNode;
            this.tail = newNode;
            return;
        }
        this.tail.next = newNode;
        this.tail = newNode;
    }
    getLength() {
        let current = this.head;
        let count = 0;
        while(current) {
            count++;
            current = current.next;
        }
        return count;
    }
    insertAtPosition(data, pos) {
        let newNode = new Node(data);
        let current = this.head;
        let length = this.getLength();
        let count= 1 ;
        if (pos < 1 || pos > length + 1) {
            console.log("invalid insertion")
            return;
        }
        if (pos === 1) return this.insertAtHead(data);
        while (current !== null && count < pos - 1){
            current = current.next;
            count++;
        }
        newNode.next = current.next;
        current.next = newNode;
        if(newNode.next == null) {
            this.tail = newNode;
        }
    }
    // deleteHead() {
    //     this.head = this.head.next;
    // }
    deleteAtPosition(index) {
        if(index === 0) {
            this.head = this.head.next;
            return;
        }
        let current = this.head;
        let prev = null;
        let count = 0;
        while(current && count < index){
            prev = current;
            current = current.next;
            count++;
        }
        if(current) {
            prev.next = current.next;
        }
    }
    printList(data) {
        let current = this.head;
        let result = '';
        while(current){
            result += current.data;
            if(current.next) result += ' -> ';
            current = current.next;
        }
        console.log(result);
    }
}

const list = new LinkedList()

list.insertAtHead(10);
list.insertAtTail(30);
list.insertAtPosition(15,2);
list.insertAtPosition(25,3);

list.printList();

list.deleteAtPosition(2)
list.deleteAtPosition(1)

list.printList();

// Output : 10 -> 15 -> 25 -> 30
// 10 -> 30



