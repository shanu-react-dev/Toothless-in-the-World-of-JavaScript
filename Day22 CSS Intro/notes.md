## CSS

_CSS stands for Cascading Style Sheets. It is used to add stylings and positionings to the HTML elements. It also used to add animations to the HTML elements. It is used to enhance the appearance of the webpages._

_It was introduced in 1996 by Hakon Wium Lee. They introduced CSS just to make the webpages look good._

## Ways to add CSS

_We can add CSS generally in three ways as follows._

1. **Inline CSS:** This is the way to add CSS by using style attribute inside an opening tag in HTML. Here the CSS properties will be written in double quotes. This way is having the highest priority. It can be used in small scale projects.

```html
<h1 style="color: red">Hello This is Inline CSS</h1>
```

2. **Internal CSS:** This is the way by which we can add CSS using style tag inside style tag we can select or target the specific elements using selectors and we can give the stylings. This way of CSS is having second priority. It can be used for mid level projects.

```html
<style>
  h1 {
    color: blue;
  }
</style>

<h1>Hii This is internal CSS</h1>
```

3. **External CSS:** This is the most efficient way and widely used by the developers to add CSS. Here we can write the CSS in external file having extension as `.css` and we can use it for multiple HTML files. This file must and should be linked inside HTML file using `<link rel='stylesheet' href='./style.css'></link>` tag.

```html
<link rel='stylesheet' href='./style.css'></link>
```

## Selectors in CSS

_Selector is a way to target or select the specific elements. So the styles can be applied only on the selected elements._

_There are five types of selectors in CSS as follows._

1. Simple selectors
2. Combinator Selectors
3. Attribute Selectors
4. Pseudo Class Selectors
5. Pseudo Element Selectors
