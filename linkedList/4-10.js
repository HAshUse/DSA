class Node {
    constructor(data) {
        this.data = data;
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
        if (!this.head) {
            this.head = this.tail = newNode;
            return;
        }
        newNode.next = this.head;
        this.head = newNode;
    }

    getLength() {
        let count = 0, current = this.head;
        while (current) {
            count++;
            current = current.next;
        }
        return count;
    }

    insertAtPosition(data, pos) {
        let length = this.getLength();
        if (pos < 1 || pos > length + 1) {
            console.log("invalid insertion");
            return;
        }
        if (pos === 1) {
            this.insertAtHead(data);
            return;
        }
        
        let newNode = new Node(data);
        let current = this.head;
        let count = 1;

        while (count < pos - 1) {
            current = current.next;
            count++;
        }
        
        newNode.next = current.next;
        current.next = newNode;

        if (newNode.next === null) {
            this.tail = newNode;
        }
    }

    printList() {
        let current = this.head;
        let result = '';
        while (current) {
            result += current.data;
            if (current.next) {
                result += " -> ";
            }
            current = current.next;
        }
        console.log(result);
    }

    reverse() {
        let prev = null;
        let current = this.head;
        this.tail = this.head;
        while(current !== null) {
            let forward = current.next;
            current.next = prev;
            prev = current;
            current = forward;
        }
        this.head = prev;
    }
        // FIND THE MIDDLE OF LINKEDLIST

    middle() {
        if(!this.head) return;
        if(this.head === this.tail) return;
        let fast = this.head;
        let slow = this.head;
        while(fast && fast.next) {
            fast = fast.next.next;
            slow = slow.next;
        }
         console.log(slow.data);
    }
}

let list = new LinkedList();
list.insertAtPosition(10, 1);
list.insertAtPosition(20, 2);
list.insertAtPosition(30, 3);
// list.insertAtPosition(40, 4);

console.log("Before Reversal: ")
list.printList();

// console.log("After Reversal: ")
// list.reverse()
// list.printList();

list.middle()


// Output:
// Before Reversal: 
// 10 -> 20 -> 30 -> 40
// After Reversal: 
// 40 -> 30 -> 20 -> 10





