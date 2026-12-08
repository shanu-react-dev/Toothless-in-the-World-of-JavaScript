## Box Model

_It is a basic concept in CSS or a CSS feature which represents the entire elements as a rectangular box in the UI. It consists of total four elements content, padding, border and margin._

_This feature helps to define the sizing, height, width, or spacing either inside or outside of an elements. It decides how the elements should behave in our viewport._

<p align="center">
  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZSQHC8qFjt11-KJ3H2a3LiDbKMY1fiQlkXf48cCrT-hcUaK_wd30vlwk&s=10" alt="My Image">
</p>

## content

_This is the innermost part of an element. It can be a text image or anything._

## padding

_This is the space between content and border. It is also a property in CSS used to either increase or decrease the space inside the element. It does not accept any negative value._

## border

_This is a line which wraps the padding space and content. It is a property in CSS used to add the border for our content. It is a shorthand property which accepts border width, border style, and border color._

```css
h1 {
  border: 2px solid blue;
}
```

## margin

_This is the outmost part of an element it defines the outer space of an element. It's a property in CSS which can accept the negative value as well._

```css
h1 {
  margin: 10px;
}
h2 {
  margin: -100px;
}
/* Both are correct. */
```
