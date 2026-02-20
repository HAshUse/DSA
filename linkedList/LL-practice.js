// delete by value homework😥

class Node {
    constructor(data) {
        this.data = data ;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
    }
    insertAtHead(data) {
        let newNode = new Node(data);
        if(!this.head) {
            this.head = newNode;
            this.tail = newNode;
            return;
        }
        newNode.next = this.head;
        this.head = newNode;
    }
    insertAtTail(data) {
        let newNode = new Node(data);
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
        let count = 1;
        while(current) {
            count++
            current = current.next;
        }
        return count;
    }
    insertAtPositon(data,index) {
        if(index < 1 && index > length + 1) {
            console.log("invalid insertions");
        }
        if(index === 1) return this.insertAtHead();
        let newNode = new Node(data);
        let length = this.getLength();
        let current = this.head;
        let count = 1;
        while(current !== null && count < index - 1) {
            current = current.next;
            count++;
        }
        newNode.next = current.next;
        current.next = newNode;
    }
    deleteHead() {
        if(!this.head) {
            return;
        }
        this.head = this.head.next;
    }deleteLat() {
        if(!this.head) {
            return;
        }
        let current = this.head;
        while(current.next.next){
            current = current.next;
        }
        current.next = null;
    }
    deleteAt(index) {
        if(index < 0 && index > length + 1){
            console.log("invalid")
            return;
        }
        if(index === 0) {
            this.head = this.head.next;
        }
        let current = this.head;
        let count = 0;
        while(current !== null && count < index - 1) {
            current = current.next;
        }
        current.next = current.next.next;
    }
    deleteByValue(data) {
        if(this.head.data == data) {
            this.head = this.head.next;
            if(this.head == null) {
                this.tail = null;
            }
            return;
        }
        let current = this.head.next;
        let prev = this.head;
        while(current !== null) {
            if(current.data == data) {
                prev.next = current.next;
                if(current.next == null) {
                    this.tail = prev;
                }
                return;
            }
            prev = current;
            current = current.next;
        }   
    }
    printList(data) {
        let current = this.head;
        let result = '';
        while(current) {
            result += current.data + ' -> ';
            current = current.next;
        }
        console.log(result + "null");
        // console.log(`Head: ${this.head.data}`);
        // console.log(`Tail: ${this.tail.data}`);
        return result;
    }
}

let list = new LinkedList();

list.insertAtHead(10);
list.insertAtTail(40);
list.insertAtPositon(20,2);
list.insertAtPositon(30,3);
list.insertAtPositon(30,4);

list.printList();

// list.deleteByValue(10);
// list.deleteByValue(30);

// list.printList();

list.deleteHead();
list.deleteLat();

list.deleteAt(1);

list.printList();

            