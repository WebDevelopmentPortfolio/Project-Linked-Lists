import { Node } from "./node.js";

export class LinkedList {
    constructor() {
        this.headNode = null;
    }

    //adds a new node to the end of the list
    append(value) {
        const newNode = new Node(value);
        if (this.headNode === null) {
            this.headNode = newNode;
        } else {
            let current = this.headNode;
            while (current.nextNode !== null) {
                current = current.nextNode;
            }
            current.nextNode = newNode;
        }
    }

    //adds a new node to the beginning of the list
    prepend(value) {
        const newNode = new Node(value, this.headNode);
        this.headNode = newNode;
    }

    //returns the total number of nodes in the list
    size() {
        let count = 0;
        let current = this.headNode || null;
        while (current !== null) {
            count++;
            current = current.nextNode;
        }
        
        return count;
    }

    //returns the value of the first node in the list; if list is empty, return undefined
    head() {
        return this.headNode ? this.headNode.value : undefined;
    }

    //returns the value of the last node in the list; if list is empty, return undefined
    tail() {
        let tailValue = "";
        if (this.size() !== 0) {
            let current = this.headNode;
            while (current.nextNode !== null) {
                current = current.nextNode;
            }
            tailValue = current.value;
        } else {
            tailValue = "undefined";
        }

        return tailValue;
    }

    //returns the value of the node at a given index
    at(index) {
        let indexValue = "";
        if (this.size() !== 0) {
            let current = this.headNode;
            for (let i = 0; i < index; i++) {
                current = current.nextNode;     
            }
            indexValue = current.value;
        } else {
            indexValue = "undefined";
        }
        
        return indexValue;
    }

    //removes the head node from the list
    pop() {
        if (this.headNode === null) return "undefined";
        const removedNode = this.headNode;
        this.headNode = this.headNode.nextNode;
        return removedNode.value;
    }

    //returns true if the passed in value is in the list and otherwise returns false.
    contains(value) {
        if (this.headNode === null) return "undefined";
        let current = this.headNode;
        let isFound = false;
        for (let i = 0; i < this.size(); i++) {
            if (current.value === value) {
                isFound = true;
                return;
            } else {
                current = current.nextNode;
            }
        }
        return isFound;
    }

    /**returns the index of the node containing the given value. If the value can’t be 
     * found in the list, it should return -1. If more than one node has a value matching the 
     * given value, it should return the index of the first node with the matching value. */
    findIndex(value) {
        if (this.headNode === null) return "undefined";
        let current = this.headNode;
        let index = -1;
        for (let i = 0; i < this.size(); i++) {
            if (current.value === value) {
                index = i;
                return;
            } else {
                current = current.nextNode;
            }
        }
        return index;
    }

    //returns the linked list objects as strings
    toString() {
        let list = "";
        let current = this.headNode;
        while (current !== null) {
            list += `( ${current.value} ) -> `;
            current = current.nextNode;
        }

        return list + "null";
    }

    //insert new nodes with the given values at the given index
    insertAt(index, ...values) {
        if (index > this.size() || index < 0) {
            throw new RangeError("Index out of bounds");
        }

        let currentIndex = index;

        for (const value of values) {
            const newNode = new Node(value);
            if (currentIndex === 0) {
                newNode.nextNode = this.headNode;
                this.headNode = newNode;
            } else {
                let current = this.headNode;

                for (let i = 0; i < currentIndex - 1; i++) {
                    current = current.nextNode;
                }
                newNode.nextNode = current.nextNode;
                current.nextNode = newNode;
            }
            currentIndex++;
        }
    }

    //removes the node at the given index
    removeAt(index) {
        if (index > this.size() || index < 0) {
            throw new RangeError("Index out of bounds");
        }

        if (index === 0) {
            this.pop();
        } else {
            let current = this.headNode;
            for (let i = 0; i < index - 1; i++) {
                current = current.nextNode;
            }

            const removedNode = current.nextNode;
            current.nextNode = removedNode.nextNode;
            return removedNode.value;
        }
    }
}