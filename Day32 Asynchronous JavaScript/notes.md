## Asynchronous JavaScript

_This is the fetaure of JavaScript or mechanism by which we can run the code in non-blocking manner. By default JavaScript is synchronous that means it will block the code execution at one time only one task can be done. The next task will wait for the first one to get completed._

_We can write asynchronous JS in various ways as follows._

1. Timer Function
2. Promise
3. Async / await
4. Node JS
5. Callback Function

_In JavaScript there are four types of timer function. These are higher order function which will accept another function as an argument and delay as well. It will allow to execute a task based on the time._

1. setTimeOut(): This function helps to execute the code after a certain period of time. It accepts two arguments first is callback function and second is delay. It will execute the code once after the delay.
2. setInterval: It is similar to setTimeOut but it executes the code again and again after certain period of time.
3. clearTimeOut: This method is used to stop the timeout. It accepts timeout as an argument.
4. clearInterval: This method helps to stop the interval. It accepts interval as an argument.
