class Node {
  constructor(data) {
    this.data = data;
    (this.prev = null), (this.next = null);
  }
}
class DoubleLinkedList {
  constructor() {
    (this.head = null), (this.tail = null);
    // this.size = 0
  }
  insertAtHead(data) {
    const newNode = new Node(data);
    if (!this.head) {
      this.head = this.tail = newNode;
    } else {
      (newNode.next = this.head),
        (this.head.prev = newNode);
        this.head = newNode;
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
    let length = this.getLength();
    if (index < 0 || index > length + 1) {
      console.log("Invalid Insertion");
      return;
    }
    if (index === 0) {
      return this.insertAtHead(data);
    }

    if (index === length) {
      return this.insertAtTail(data);
    }
    const newNode = new Node(data);
    let current = this.head;

    for (let i = 0; i < index - 1; i++) {
      current = current.next;
    }
    newNode.next = current.next;
    current.next.prev = newNode;
    newNode.prev = current;
    current.next = newNode;
  }

  deleteHead() {
    if (!this.head) return;
    let current = this.head;
    if (this.head === this.tail) {
      this.head = this.tail = null;
    } else {
      current.next.prev = null;
      this.head = current.next;
      current.next = null;
    }
  }
  deleteTail() {
    if (!this.tail) return;
    let temp = this.tail;
    if (this.head == this.tail) {
      this.head = this.tail = null;
    } else {
      this.tail = temp.prev;
      this.tail.next = null;
      temp.prev = null;
    }
  }

  deleteAtPosition(pos) {
    if (pos <= 0 || !this.tail) return;

    let current = this.head;
    let count = 1;
    while (current && count < pos) {
      current = current.next;
      count++;
    }
    if (!current) return;
    if (current == this.head) {
      this.deleteHead();
    } else if (current == this.tail) {
      this.deleteTail();
    } else {
      let temp = current.prev;
      temp.next = current.next;
      current.next.prev = temp;

      current.next = null;
      current.prev = null;
    }
  }

  printList() {
    let forward = [];
    let current = this.head;
    while (current) {
      forward.push(current.data);
      current = current.next;
    }

    let backward = [];
    let temp = this.tail;
    while (current) {
      backward.push(temp.data);
      temp = temp.prev;
    }

    console.log("Forward:", forward.join(" <-> "));
    console.log("Backward:", backward.join(" <-> "));
  }
}

const list = new DoubleLinkedList();

list.insertAtHead(10);
list.insertAtTail(30);
list.insertAtTail(50);
list.insertAtPosition(20, 1);
list.insertAtPosition(25, 2);

list.printList();

list.deleteHead();
list.deleteTail();

list.deleteAtPosition(3);
list.printList();
