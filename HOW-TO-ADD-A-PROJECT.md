# How to add a project

You need two things: a card on the home page and a page for the project. Both are in `index.html`.

## 1. Add the picture

Save a screenshot in the `img` folder with a short name, such as `bakery.webp`. Make it at least 1280 pixels wide, or it will look blurry. Crop out your browser's own tabs and address bar.

## 2. Add the card

Find `<div class="works">` and paste this where you want the card to appear. Change the words, the picture name and `#bakery`.

```html
<article>
  <div class="window"><img src="img/bakery.webp" alt="What the picture shows" width="1280" height="600" loading="lazy"></div>
  <h3>Name of the project</h3>
  <p>One or two sentences on what it does for the business.</p>
  <a href="#bakery">Read about the bakery site</a>
</article>
```

Cards sit two to a row.

## 3. Add the project page

Find `<!-- Project page: Sante Diagnostics -->`. Copy everything from that line down to the next `</article>`, and paste it just below. In your copy, change:

- `id="sante"` to `id="bakery"`, matching the link on your card
- `sante-title` to `bakery-title`, in both places
- the words and the picture names

Keep the word `hidden` at the end of the first line. The page appears when someone opens the link.

## 4. Check it

Open `index.html` in your browser, click the new card, then use the back link.

If the project is a practice piece, say so on its page, the way the lab system does.
