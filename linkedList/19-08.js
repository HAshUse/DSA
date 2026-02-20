class Node{
    constructor(data) {
        this.data = data;
        // this.address = address;
        this.next = null;
    }
}

node1 = new Node(12);
// console.log(node1);

class LinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
    }
    insertAtHead(data) {
        const newNode = new Node(data);
        if(!this.head){
            this.head = newNode;
            this.tail = newNode;
        }
        newNode.next = this.head;           //Linking node
        this.head = newNode;                   //   Updating node
    }
    insertAtTail(data){
        let newNode = new Node(data);
        this.tail.next = newNode;
        this.tail = newNode;
    }
    printList(data) {
        let current = this.head;
        let result = "";
        while(current){
            result += current.data + "->";
            current = current.next;
        }
        console.log(result + "null");
    }
}

let list = new LinkedList();
list.insertAtHead(10)
list.insertAtTail(25)

list.printList();