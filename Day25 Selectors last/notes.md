## Attribute Selectors

_Attribute selectors in HTML is used to target the elements based on their attribute. To target any element based on their attribute we need to use attribute name inside square bracket._

```css
/* It will target the all elements which is having type as an attribute such as input tag. */
[type] {
  color: blue;
}

/* It will target the all input tag which is having the type attribute with value as text. */
[type="text"] {
  background: red;
}
```

## Pseudo Class Selector

_These are keywords in CSS used to target the elements based on their state. It will change the stylings based on the state of an element. It must and should be used after colon._

```css
/* Here by default the color of heading will be the default color but when we will take our cursor over h1 then it will change the color to blue. */

/* We have lots of Pseudo Class selectors such as hover, active, focus, visited, not, first-child, last-child, nth-child(), nth-child(odd), nth-child(even), valid, invalid, etc. */
h1:hover {
  color: blue;
}
```

## Pseudo Element Selector

_Pseudo Element Selector is also keywords in CSS and it is used to style the specific part of an element in CSS. It can be used after a pair of colon._

```css
/* Here the following code will change the color of the first line only of the paragraph in red color */
p::first-line {
  color: red;
}

/* There are lots of Pseudo ELement selectors in css such as first-line, first-letter, after, before, marker, selection, placeholder etc. */
```
