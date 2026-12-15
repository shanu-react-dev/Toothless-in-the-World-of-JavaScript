## Events in JavaScript

_Event is an action performed by users inside the browser. It defines what needs to be done after the action of users._

_There are four types of events in JavaScript as follows_

1. Mouse Event
2. Keyboard Events
3. Form Event
4. Windows event

_We can add the events in three ways._

1. using HTML attributes
2. using DOM methods
3. using `addEventListener()` method

## addEventListener()

_This is a method by which we can add the events on the targeted elements. It accepts two arguments one is event name another is callback function (Event handler function). This function will be executed once the specified event is triggered._

_An event is having three phases as follows_

1. Event Catpuring: _This is the first phase where event will propagate from top most parent to the target element._
2. Event Bubbling: _This is the last phase where event will propagate from target element to the top most parent element._
3. Event Propagation: _This is the combination of capturing and bubbling._
