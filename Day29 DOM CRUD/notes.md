## Creation of the elements in DOM

_In JS DOM we can create an element using `document.createElement()` method it accepts one tag name as an argument and creates the desired element._

_Using this method we can only create the elements to make it visible inside our UI we need to append this using `appendChild()` or `append()` method._

## appendChild() vs append()

_Both methods are used to add the elements inside our document. appendChild method accepts only one argument and it can be added. Whereas append method helps to add multiple elements at the same time._

## innerText vs innerHTML vs textContent

_These are the properties used to update or read the text content for our HTML elements. innerText this will be holding only the visible text inside the UI, `innerHTML` holds the elements and the text content together whereas textContent will hold all the visible or hidden text cotent._

_All of these three properties are used to update the content dynamically inside the UI._

## getAttribute()

_This is a method which accepts one attribute name and returns the value of the specified argument. If the specified attribute is not there then it will return null._

## setAttribute()

_This is a method which accpets two arguments first is attribute name and the second one is attribute value. It helps to add an attribute to the HTML elements._

## getAttributeNames()

_This is a method which returns an array containing the attribute names for the specified tags or elements._

## classList

_This is a property which will return one array containing the class names for an element. This property contains one `add()` method by which we can add multiple class names for the element._
