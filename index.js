class Queue {
  constructor() {
    this.items = [];
  }

  enqueue(element) {
    this.items.push(element);
    return this.items.length;
  }

  dequeue() {
    if (this.isEmpty()) {
      return undefined;
    }

    return this.items.shift();
  }

  peek() {
    if (this.isEmpty()) {
      return undefined;
    }

    return this.items[0];
  }

  isEmpty() {
    return this.items.length === 0;
  }
}

class PrinterQueue {
  constructor() {
    this.queue = new Queue();
  }

  addJob(job) {
    return this.queue.enqueue(job);
  }

  processJob() {
    return this.queue.dequeue();
  }

  processJobs() {
    const processed = [];

    while (!this.queue.isEmpty()) {
      processed.push(this.queue.dequeue());
    }

    return processed;
  }

  printQueue() {
    if (this.queue.isEmpty()) {
      return "Queue is empty";
    }

    return this.queue.items.join(" -> ");
  }

  printNextJob() {
    return this.processJob();
  }

  peekNextJob() {
    return this.queue.peek();
  }

  isEmpty() {
    return this.queue.isEmpty();
  }
}


const printerQueue = new PrinterQueue();

printerQueue.addJob("report.pdf");
printerQueue.addJob("invoice.docx");
printerQueue.addJob("slides.pptx");

console.log("Initial queue:", printerQueue.printQueue());
console.log("Process one:", printerQueue.processJob());
console.log("Queue after one:", printerQueue.printQueue());
console.log("Process remaining:", printerQueue.processJobs());
console.log("Final queue:", printerQueue.printQueue());
