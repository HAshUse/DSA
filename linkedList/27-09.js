class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class CircularLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  insertAtHead(data) {
    let newNode = new Node(data);
    if (!this.head) {
      this.head = this.tail = newNode;
      newNode.next = newNode;
    } else {
      newNode.next = this.head;
      this.head = newNode;
      this.tail.next = this.head;
    }
  }

  insertAtTail(data) {
    let newNode = new Node(data);
    if (!this.head) {
      this.head = this.tail = newNode;
      newNode.next = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
      this.tail.next = this.head;
    }
  }

  deleteNode(data) {
    //empty list
    if (!this.head) {
      console.log("Your List is empty!");
      return;
    } 
      //single node deletion
      if (this.head === this.tail && this.head.data === data) {
          this.head = this.tail = null;
          return;
        }
        let temp = this.tail;
        let current = temp.next;
      // delete at head
      do {
        // traversing the list
        if (current.data === data) {
          temp.next = current.next;
          if (current === this.head) {
            this.head = current.next;
            this.tail.next = this.head;
            temp = this.head;
          }
        //   delete at tail
          if(current === this.tail) {
            this.tail = temp;
            this.tail.next = this.head;
            current.next = null;
          } else {

              temp.next = current.next;
            //   current.next = null;
        }
        return;
        }
        temp = current;
        current = current.next;
      } while (current !== this.head)
        console.log("values not found in the list")
  }

  traverse() {
    let result = [];
    if (!this.head) return result;
    let current = this.head;
    do {
      result.push(current.data);
      current = current.next;
    } while (current !== this.head);
    return result;
  }
}

let list = new CircularLinkedList();
list.insertAtHead(10);
list.insertAtTail(20);
list.insertAtTail(30);
list.deleteNode(10);

console.log(list.traverse()); 


// reverse a linked List

