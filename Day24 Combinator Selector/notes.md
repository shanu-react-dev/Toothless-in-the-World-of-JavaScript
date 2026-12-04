## Combinator Selector

_Combinator Selector helps to target multiple elements at the same time based on the relation such as child element or sibling elements. There are four combinator Selectors as follows._

1. **Descendent Selector:** This selector helps to target the direct child as well as indirect child of an element. Here is the syntax to use this selector.

```css
.flist li {
  /* It will select the each li tag which is present inside the .flist class */
  color: blue;
}
```

2. **Child Selector:** This selector helps to target only the nearest child elements. It will not targe the indirect child elements. Here we have the syntax.

```css
.flist > li {
  /* It will target the li tag which is present only inside the .flist class */
  color: lightcoral;
}
```

3. **Adjacent Sibling Selector:** This selector helps to target the sibling elements. It will target the nearest sibling element. Below the syntax is written.

```css
/* It will target the p tags which is present just after h1 tag. */
h1 + p {
  color: lightcoral;
}
```

4. **General Sibling Selector:** This selector helps to target the all specified sibling elements at a time.

```css
/* This will select the entire p tag which is sibling of h1 element. */
h1 ~ p {
  color: lightcoral;
}
```
