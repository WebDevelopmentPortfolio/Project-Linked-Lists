import { LinkedList } from "./linkedList.js";

const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");
list.insertAt(3, "rabbit", "horse");
list.removeAt(3);
list.prepend("fish");

console.log(list.toString());
