# AURA PERFUMES

A responsive front-end perfume e-commerce demonstration built with HTML5, CSS3 and vanilla JavaScript.

## Run in VS Code
1. Extract `AURA-PERFUMES.zip`.
2. Open the `AURA-PERFUMES` folder in VS Code.
3. Install the **Live Server** extension if it is not already installed.
4. Right-click `index.html` and choose **Open with Live Server**.
5. Use the navigation to visit Men, Women, Login, Register, Cart, Checkout, About and Contact.

## Included features
- 10 men's and 10 women's sample fragrances.
- Product search, category filter and price sorting.
- Product cards open a larger product-details view when clicked.
- Add to bag, remove, quantity controls, totals and cart persistence using localStorage.
- Demo registration/login/logout and protected checkout.
- Form validation for email, password and 10-digit mobile number.
- Persistent light/dark theme toggle.
- Responsive mobile navigation.
- Three-image homepage slider and click-to-enlarge gallery support (`data-gallery`).
- Newsletter and contact form demo feedback.

## Important demo notes
- This is a front-end academic project. Login details and cart data are stored in the browser's localStorage; this is not secure authentication.
- Checkout is a mock order confirmation. It does not collect payment card details or process real payments.
- Product photos load from Unsplash, so an internet connection is needed for the images. Replace image URLs with your own files in `images/` if you want fully local images.
- The `images/` folder is included as the place to store your own logo and product images.

## Five compulsory PCIE-2 JavaScript features
1. **Form validation:** `JS/auth.js` validates registration, login and contact forms.
2. **Light/dark mode:** `JS/main.js` toggles and saves the theme in localStorage.
3. **Interactive navigation:** `JS/main.js` opens/closes the mobile navigation.
4. **Image slider and gallery preview:** slider is on `index.html`; images marked `data-gallery` open in a larger preview.
5. **Search:** `JS/products.js` filters collection products by product name. Category and price sorting are also included.
