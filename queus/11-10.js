class Queue {
    constructor() {
        this.item = []
    }

    enqueue(element) {
        // add element to queue
        this.item.push(element)
    }

    // remove element from queue
    dequeue() {
        if(this.isEmpty()) return "Queue is empty"
        return this.item.shift();
    }

    isEmpty() {
        // check the queue is empty
        return this.item.length === 0
    }

    peek() {
        if(this.isEmpty()) return "Queue is empty" ;
       return this.item[0];
    }

    size() {
       return this.item.length;
    }

    printQueue() {
        let queueStrings = '';
        for(let i=0;i<this.size();i++) {
            queueStrings += this.item[i] + ' ';
        }
        console.log("Queue :" + queueStrings);
    }

}

let myQueue = new Queue();
myQueue.enqueue(1)
myQueue.enqueue(2)
myQueue.enqueue(3)
myQueue.enqueue(4)
myQueue.dequeue()
myQueue.dequeue()
console.log("length :", myQueue.size())
console.log("isEmpty :", myQueue.isEmpty())
console.log("peek",myQueue.peek())

myQueue.printQueue();