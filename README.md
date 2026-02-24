### 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
getElementById: It is a method that is used to select a single HTML element using it’s unique ID attribute
getElementsByClassName: It is a method that is used to select all element that has a specific class name
querySelector: It is a method that is used to select the first element that matches a specific CSS selector
querySelectorAll: It is a method that is used to select all elements that matches a specific CSS selector

### 2. How do you create and insert a new element into the DOM?
Steps: 
•	Create the element
  o	document.createElement()
•	Customize the element
  o	Add text, class, attribute
•	Identify the parent
  o	Find an existing element that will act as the parent of new element
•	Insert the element
  o	appendChild(), append(), prepend()

### 3. What is Event Bubbling? And how does it work?
Event bubbling is a concept in Javascript that describes how browsers handle events triggered on nested elements.
It works in the following way
•	The target: you click a specific element. Ex: A button
•	The trigger: The click event fires on that button first
•	The bubble: The event then moves upward to its parent, then grandparent and so on until it hits the document and window objects

### 4. What is Event Delegation in JavaScript? Why is it useful?
Event delegation is a design pattern that uses bubbling to handle events efficiently.  It is a technique where instead of attaching event listeners to multiple child elements, we attach a single event listener to their parent element and use event bubbling to handle events for the children.

### 5. What is the difference between preventDefault() and stopPropagation() methods?

preventDefault(): This method stops the default behaviour of an element from occuring. It doesn’t stop the event from bubbling, it only cancels the browsers built in behavior
stopPropagation(): This method stops the event from bubbling up the tree and stops it before it reaches next parent. It doesn’t stop the default browser behavior. 
