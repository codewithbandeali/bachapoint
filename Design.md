# Kids Toys & Books E-commerce
## Complete UI/UX Design System & Design Tokens

**Version:** 1.0  
**Platform:** E-commerce website  
**Industry:** Toys, educational products, books and craft supplies  
**Design direction:** Modern, playful, colourful, clean and conversion-focused  
**Target audience:** Parents, families, gift buyers and educators.

---

# 1. DESIGN DIRECTION

### Design principles

1. Playful but professional.
2. Colourful but not visually overwhelming.
3. Product-first shopping experience.
4. Easy navigation for parents.
5. Strong product photography.
6. Consistent spacing and typography.
7. Mobile-first responsive design.
8. Accessible interactions.
9. Trust-focused shopping experience.
10. Simple checkout journey.

### Visual identity

- Primary identity: Bright and cheerful.
- Secondary identity: Educational and trustworthy.
- Visual style: Soft pastel backgrounds with vibrant accents.
- Shapes: Rounded corners and friendly illustrations.
- Product cards: Clean white surfaces.
- Buttons: Strong yellow CTAs with dark text.
- Main text: Deep navy.

---

# 2. COLOUR DESIGN TOKENS

## 2.1 Primary colours

| Token | HEX | Usage |
|---|---|---|
| color-primary | #F6B900 | Main buttons |
| color-primary-hover | #E5A900 | Button hover |
| color-primary-light | #FFF3C4 | Light backgrounds |
| color-primary-dark | #B98200 | Dark accent |
| color-secondary | #F52D91 | Promotions |
| color-secondary-light | #FFE5F1 | Pink backgrounds |
| color-secondary-dark | #C9196C | Pink emphasis |

## 2.2 Brand accent colours

| Token | HEX | Usage |
|---|---|---|
| color-blue | #36A9E1 | Educational categories |
| color-blue-light | #E4F5FF | Blue surfaces |
| color-purple | #B985EF | Creative categories |
| color-purple-light | #F2E8FF | Purple surfaces |
| color-green | #36C98B | Success |
| color-green-light | #E4F8EE | Success surfaces |
| color-orange | #FF9D42 | Special offers |
| color-orange-light | #FFF0DF | Promotional surfaces |
| color-red | #E94343 | Sale and error |

## 2.3 Neutral colours

| Token | HEX | Usage |
|---|---|---|
| neutral-950 | #172033 | Main headings |
| neutral-900 | #242A35 | Main text |
| neutral-700 | #515B6B | Secondary text |
| neutral-600 | #687386 | Supporting text |
| neutral-400 | #A8B0BC | Disabled text |
| neutral-300 | #DCE1E8 | Borders |
| neutral-200 | #EAEDEF | Dividers |
| neutral-100 | #F5F7FA | Backgrounds |
| neutral-50 | #FAFBFC | Subtle backgrounds |
| white | #FFFFFF | Cards and surfaces |

## 2.4 Semantic colours

| Token | HEX | Usage |
|---|---|---|
| success | #168A52 | Success messages |
| warning | #B96B00 | Warnings |
| danger | #D92D36 | Errors |
| info | #1877C9 | Information |

**Important:** Use dark text on yellow buttons. Never use white text on light yellow backgrounds.

---

# 3. BACKGROUND DESIGN TOKENS

| Token | Value |
|---|---|
| page-background | #FFFFFF |
| section-background | #FAFBFC |
| warm-background | #FFF9F0 |
| pink-background | #FFF0F6 |
| blue-background | #EFF8FF |
| purple-background | #F7F0FF |
| card-background | #FFFFFF |
| footer-background | #102B57 |

Use colourful backgrounds selectively. Not every homepage section needs a different saturated colour.

---

# 4. TYPOGRAPHY SYSTEM

## Font families

**Primary font:** Nunito Sans

**Secondary font:** Poppins

Suggested usage:
- Headings: Poppins, bold.
- Body text: Nunito Sans.
- Product titles: Nunito Sans, semibold.
- Prices: Nunito Sans, bold.
- Buttons: Nunito Sans, bold.

## Typography scale

| Token | Desktop size | Mobile size | Weight |
|---|---:|---:|---|
| display-xl | 48px | 34px | 800 |
| display-lg | 40px | 30px | 800 |
| heading-h1 | 36px | 28px | 800 |
| heading-h2 | 30px | 24px | 700 |
| heading-h3 | 24px | 20px | 700 |
| heading-h4 | 20px | 18px | 700 |
| heading-h5 | 18px | 16px | 700 |
| body-lg | 18px | 16px | 400 |
| body-md | 16px | 15px | 400 |
| body-sm | 14px | 13px | 400 |
| caption | 12px | 12px | 400 |
| label | 13px | 12px | 700 |

## Line heights

| Element | Line height |
|---|---|
| Display headings | 1.1 |
| Section headings | 1.25 |
| Product titles | 1.4 |
| Body paragraphs | 1.6 |
| Buttons | 1.2 |

## Typography rules

- Use no more than two font families.
- Avoid extremely thin fonts.
- Keep product names readable.
- Use sentence case for most headings.
- Avoid long uppercase headings.
- Maintain consistent text hierarchy.

---

# 5. SPACING DESIGN TOKENS

Use a 4px base spacing system.

| Token | Value |
|---|---:|
| space-0 | 0px |
| space-1 | 4px |
| space-2 | 8px |
| space-3 | 12px |
| space-4 | 16px |
| space-5 | 20px |
| space-6 | 24px |
| space-8 | 32px |
| space-10 | 40px |
| space-12 | 48px |
| space-16 | 64px |
| space-20 | 80px |
| space-24 | 96px |

## Layout spacing

| Element | Desktop | Mobile |
|---|---:|---:|
| Page side padding | 32px | 16px |
| Section spacing | 56px | 36px |
| Section heading margin | 24px | 18px |
| Product grid gap | 16px | 12px |
| Category gap | 16px | 12px |
| Card padding | 16px | 12px |
| Button horizontal padding | 20px | 16px |

---

# 6. BORDER RADIUS TOKENS

| Token | Value |
|---|---:|
| radius-none | 0px |
| radius-xs | 4px |
| radius-sm | 8px |
| radius-md | 12px |
| radius-lg | 16px |
| radius-xl | 20px |
| radius-2xl | 24px |
| radius-full | 9999px |

Recommended:
- Product cards: 12px.
- Category cards: 16px.
- Hero banners: 20px.
- Buttons: 8px.
- Pills: 9999px.

---

# 7. SHADOW TOKENS

| Token | Value |
|---|---|
| shadow-xs | 0 1px 2px rgba(20,30,50,.05) |
| shadow-sm | 0 2px 6px rgba(20,30,50,.06) |
| shadow-md | 0 4px 12px rgba(20,30,50,.08) |
| shadow-lg | 0 8px 24px rgba(20,30,50,.10) |
| shadow-xl | 0 12px 32px rgba(20,30,50,.12) |

Usage:
- Product cards: shadow-sm.
- Dropdown menus: shadow-md.
- Modals: shadow-xl.
- Hero: preferably no heavy shadow.

---

# 8. CONTAINER AND GRID SYSTEM

## Maximum container widths

| Token | Width |
|---|---:|
| container-sm | 640px |
| container-md | 768px |
| container-lg | 1024px |
| container-xl | 1200px |
| container-2xl | 1440px |

Recommended main content width: 1440px maximum.

## Responsive breakpoints

| Breakpoint | Width |
|---|---:|
| xs | 320px |
| sm | 375px |
| md | 640px |
| tablet | 768px |
| laptop | 1024px |
| desktop | 1280px |
| wide | 1440px |
| ultrawide | 1600px |

## Product grid

| Screen | Columns |
|---|---:|
| 320–639px | 2 |
| 640–767px | 3 |
| 768–1023px | 3 |
| 1024–1279px | 4 |
| 1280px+ | 5 |

Use CSS grid with minmax and avoid fixed product widths.

---

# 9. BUTTON DESIGN SYSTEM

## Primary button

- Background: #F6B900
- Text: #172033
- Font size: 14px
- Weight: 700
- Height: 44px
- Radius: 8px
- Horizontal padding: 20px

States:
- Default: #F6B900
- Hover: #E5A900
- Active: #CC9700
- Disabled: #EAEDEF
- Focus: 2px accessible focus outline.

## Secondary button

- Background: #FFFFFF
- Text: #172033
- Border: 1px solid #DCE1E8
- Hover background: #F5F7FA

## Pink promotional button

- Background: #F52D91
- Text: #FFFFFF
- Hover: #D91D79

## Button sizes

| Size | Height |
|---|---:|
| Small | 32px |
| Medium | 40px |
| Large | 48px |
| Extra large | 52px |

## Button variants

1. Primary
2. Secondary
3. Outline
4. Ghost
5. Destructive
6. Icon-only
7. Add to Cart
8. Shop Now
9. View All
10. Buy Now

Every button must have default, hover, focus, active and disabled states.

---

# 10. HEADER DESIGN SYSTEM

## Announcement bar

- Height: 30px.
- Background: #087BC0 or brand blue.
- Text: White.
- Font: 12px semibold.
- Content: Free shipping, promotional offers.

## Main header

- Desktop height: 76px.
- Background: White.
- Logo width: 150–180px.
- Search height: 44px.
- Search radius: 8px.
- Cart and wishlist icons: 22–24px.

## Navigation

- Height: 42px.
- Background: #F6B900.
- Font size: 13px.
- Font weight: 700.
- Active item: visually highlighted.
- Dropdown: white surface with shadow-md.

Navigation:
- Home
- Toys
- Educational Toys
- Books
- School Supplies
- New Arrivals
- Offers

## Mobile header

- Compact top row.
- Logo and menu icon.
- Search in a separate full-width row.
- Cart icon always accessible.
- Navigation through an accessible drawer.

---

# 11. SEARCH COMPONENT

Search field:
- Height: 46px.
- Background: #F5F7FA.
- Border: #DCE1E8.
- Radius: 8px.

Features:
- Search suggestions.
- Product thumbnail.
- Product name.
- Price.
- Recent searches.
- Clear search button.
- Empty state.
- No-results state.

Search should support partial product names and relevant category searches.

---

# 12. PRODUCT CARD DESIGN SYSTEM

Every product card should follow the same structure.

## Card anatomy

1. Product image.
2. Sale / New / Best Seller badge.
3. Wishlist button.
4. Product title.
5. Rating.
6. Current price.
7. Original price.
8. Discount percentage.
9. Add to Cart button.

## Dimensions

- Desktop card: flexible grid width.
- Image area: 4:3 ratio.
- Image padding: 8–12px.
- Card radius: 12px.
- Card padding: 12px.
- Button height: 40px.

## Product image

- Object-fit: contain.
- White or neutral background.
- Consistent crop.
- No stretched images.
- Same visual scale across a row.

## Product title

- Font: 14px.
- Weight: 600.
- Maximum: 2 lines.
- Fixed title area to maintain consistent card height.

## Price

- Current price: 16px bold.
- Original price: 12px strikethrough.
- Sale badge: red or pink.
- Price colour: #172033.

## Product card states

- Default.
- Hover.
- Wishlist selected.
- Added to cart.
- Out of stock.
- Loading.
- Discounted.
- New arrival.

---

# 13. CATEGORY CARD DESIGN SYSTEM

- Aspect ratio: 1:1.
- Radius: 16px.
- Image: centered.
- Image area: approximately 70%.
- Text area: approximately 30%.
- Title: 14px semibold.
- Padding: 12px.

Category colours:
- Yellow: #FFF0B3.
- Pink: #FFE0EC.
- Blue: #DDF2FF.
- Purple: #EDE0FF.
- Green: #DFF6E8.
- Orange: #FFE8D1.

Category cards:
- Art & Craft.
- Educational Toys.
- Puzzles.
- Construction Toys.
- Pretend Play.
- Slime.
- Magnets.
- Activity Games.
- New Arrivals.
- School Supplies.
- Accessories.
- Return Gifts.

All cards must be fully clickable.

---

# 14. HERO BANNER SYSTEM

Desktop:
- Aspect ratio approximately 3.2:1.
- Minimum height: 280px.
- Maximum height: 380px.
- Radius: 20px.
- Two-column layout.

Left:
- Heading.
- Supporting description.
- Promotional offer.
- CTA.

Right:
- Product composition or lifestyle image.

Mobile:
- Stack text and image.
- Height: auto.
- Text first.
- CTA full-width where appropriate.
- No cropped headline or essential offer information.

Hero typography:
- Desktop: 40–48px.
- Mobile: 28–32px.

---

# 15. AGE CATEGORY SYSTEM

Age categories:
- 0–2.
- 2–4.
- 4–7.
- 7–10.
- 10+.

Each age card must contain:
- Age range.
- Illustration.
- Short label.
- Navigation action.

Use equal card dimensions and clear active states.

---

# 16. EDUCATIONAL SKILLS SECTION

Six categories:

1. Fine Motor Skills.
2. Gross Motor Skills.
3. Cognitive Skills.
4. Linguistic Skills.
5. Numeracy Skills.
6. Problem Solving.

Each card contains:
- Illustration or icon.
- Skill name.
- Short benefit statement.
- Relevant category link.

Design:
- Light blue background.
- White individual cards.
- 12px radius.
- Consistent icon dimensions.

---

# 17. CRAFT SUPPLIES SECTION

Design:
- Light pink section background.
- White product cards.
- Pink heading accents.
- Consistent image dimensions.

Categories:
- Crayons.
- Paints.
- Clay.
- Craft kits.
- Puzzles and activities.
- Drawing supplies.

---

# 18. BOOKS SECTION

## Shop books by age

- 0–2.
- 2–4.
- 4–7.
- 7–10.
- 10+.

## Shop books by type

- Board Books.
- Hardcover.
- Paperback.
- Special Books.

Book cards should use:
- Portrait image ratio.
- Consistent cover presentation.
- Readable titles.
- Author information where available.
- Price.
- Add to Cart.

Recommended book image ratio: 2:3.

---

# 19. TESTIMONIAL COMPONENT

Each review card:
- Customer name.
- Verified purchase label when applicable.
- Star rating.
- Review text.
- Optional customer image with consent.

Design:
- White background.
- Border: #EAEDEF.
- Radius: 12px.
- Padding: 16px.
- Minimum readable text size: 14px.

Do not fabricate testimonials or ratings.

---

# 20. PROMOTIONAL BADGES

| Badge | Background | Text |
|---|---|---|
| SALE | #E94343 | White |
| NEW | #1877C9 | White |
| BEST SELLER | #FF9D42 | Dark |
| HOT | #F52D91 | White |
| DISCOUNT | #168A52 | White |
| OUT OF STOCK | #687386 | White |

Badge typography: 10–11px bold.

Use badges only where the status is accurate.

---

# 21. ICON SYSTEM

Recommended icon library: Lucide.

Icon sizes:
- Small: 16px.
- Medium: 20px.
- Large: 24px.
- Extra large: 32px.

Common icons:
- Search.
- Shopping cart.
- Heart.
- User.
- Menu.
- Chevron down.
- Chevron right.
- Star.
- Truck.
- Package.
- Shield check.
- Credit card.
- Phone.
- Mail.
- Instagram.
- Facebook.
- WhatsApp.

Keep stroke width consistent, preferably 2px.

Use one icon family throughout the site.

---

# 22. CART AND WISHLIST

Cart features:
- Cart item count.
- Product thumbnail.
- Product title.
- Quantity controls.
- Unit price.
- Subtotal.
- Remove action.
- Continue shopping.
- Checkout CTA.

Wishlist:
- Add/remove toggle.
- Filled heart when selected.
- Persistent saved items for logged-in customers.
- Empty wishlist state.

Provide visible confirmation when products are added or removed.

---

# 23. CHECKOUT DESIGN SYSTEM

Checkout steps:

1. Shopping cart.
2. Customer information.
3. Delivery address.
4. Shipping method.
5. Payment method.
6. Order review.
7. Order confirmation.

Payment options must reflect the actual available payment methods.

For each form:
- Clearly labelled fields.
- Inline validation.
- Required field indicators.
- Helpful error messages.
- Mobile-friendly inputs.

Minimize unnecessary checkout steps.

---

# 24. TRUST AND DELIVERY COMPONENTS

Four main benefits:

- Cash on Delivery.
- Order Confirmation.
- Timely Dispatch.
- Tracking Updates.

Each component:
- Icon or illustration.
- Short title.
- One-line explanation.

Only advertise delivery promises that the business can actually fulfil.

---

# 25. FOOTER DESIGN SYSTEM

Background: #102B57.

Text: White.

Secondary text: #C8D5EA.

Four columns:

1. Brand information.
2. Quick Links.
3. Customer Support.
4. Newsletter and social media.

Footer links:
- About Us.
- Contact Us.
- FAQs.
- Shipping Policy.
- Return Policy.
- Privacy Policy.
- Terms & Conditions.

Newsletter:
- Email input.
- Subscribe button.
- Validation.
- Success message.

Mobile footer:
- Accordion sections.
- Stacked layout.
- Readable link spacing.

---

# 26. FORM DESIGN TOKENS

Input height: 44px.

Border: 1px solid #DCE1E8.

Radius: 8px.

Padding: 12px.

Focus:
- Visible focus outline.
- Border colour: #1877C9.

States:
- Default.
- Hover.
- Focus.
- Error.
- Disabled.
- Success.

Labels must remain visible even after users enter text.

---

# 27. INTERACTION AND ANIMATION

Recommended transitions:

| Interaction | Duration |
|---|---:|
| Button hover | 150ms |
| Card hover | 200ms |
| Dropdown | 180ms |
| Modal | 200ms |
| Drawer | 250ms |
| Image hover | 200ms |

Animations:
- Subtle card lift.
- Smooth dropdown appearance.
- Button colour transitions.
- Wishlist heart feedback.
- Cart confirmation.
- Carousel transitions.

Avoid excessive bouncing, flashing or distracting animation.

Respect the user's reduced-motion preference.

---

# 28. IMAGE AND MEDIA GUIDELINES

Product photography:
- High resolution.
- Consistent lighting.
- Neutral background.
- Correct proportions.
- No stretching.
- Consistent image treatment.

Recommended formats:
- WebP.
- AVIF where supported.
- PNG for transparent graphics.
- SVG for vector icons and logos.

Recommended aspect ratios:

| Image type | Ratio |
|---|---|
| Hero | 3.2:1 |
| Product | 4:3 |
| Category | 1:1 |
| Books | 2:3 |
| Promotional banner | 3:1 |
| Testimonial avatar | 1:1 |

Always provide appropriate image dimensions and responsive image sources.

---

# 29. ACCESSIBILITY STANDARDS

Target: WCAG 2.2 AA.

Requirements:
- Text contrast of at least 4.5:1 for normal text.
- Keyboard navigation.
- Visible focus indicators.
- Accessible labels.
- Descriptive image alt text.
- Proper heading hierarchy.
- Minimum 24px WCAG target size, with 44px preferred for primary touch controls.
- Error messages understandable without relying on colour alone.
- Screen-reader-friendly cart updates.
- Reduced motion support.

---

# 30. SEO AND CONTENT STRUCTURE

Each page should include:
- One clear H1.
- Logical H2 and H3 headings.
- Descriptive product titles.
- Unique meta title and description.
- Descriptive image alt text.
- Breadcrumb navigation.
- Product structured data where applicable.
- Correct canonical URLs.

Do not repeat the same heading structure or keyword excessively across the homepage.

---

# 31. PERFORMANCE STANDARDS

Recommended targets:
- Largest Contentful Paint: ≤2.5 seconds.
- Interaction to Next Paint: ≤200ms.
- Cumulative Layout Shift: ≤0.1.

Implementation:
- Compress product images.
- Lazy-load below-the-fold images.
- Prioritize the main hero image.
- Reserve image dimensions.
- Minimize unnecessary JavaScript.
- Avoid excessive animation libraries.
- Optimize fonts.
- Use responsive image delivery.

---

# 32. DESIGN QA CHECKLIST

## Visual QA
- [ ] Colours follow design tokens.
- [ ] Typography is consistent.
- [ ] Product cards have equal heights.
- [ ] Images use correct aspect ratios.
- [ ] Section spacing is consistent.
- [ ] Buttons have consistent dimensions.
- [ ] No text overflow.
- [ ] No distorted images.

## Responsive QA
- [ ] 320px.
- [ ] 375px.
- [ ] 390px.
- [ ] 430px.
- [ ] 768px.
- [ ] 1024px.
- [ ] 1280px.
- [ ] 1440px.
- [ ] 1600px.

## Functional QA
- [ ] Search works.
- [ ] Navigation works.
- [ ] Category links work.
- [ ] Product details open.
- [ ] Add to Cart works.
- [ ] Wishlist works.
- [ ] Quantity controls work.
- [ ] Checkout works.
- [ ] Forms validate.
- [ ] WhatsApp/contact links work.

## Accessibility QA
- [ ] Keyboard navigation.
- [ ] Screen reader labels.
- [ ] Focus states.
- [ ] Colour contrast.
- [ ] Image descriptions.
- [ ] Accessible form errors.

---

# 33. FINAL DESIGN RULES

1. Never introduce random new colours outside the approved palette without updating the tokens.
2. Never use inconsistent card radii.
3. Never use different product image proportions within the same product grid.
4. Never compress product titles to fit too many columns.
5. Never sacrifice readability for decorative elements.
6. Never use more than two main font families.
7. Never make every section visually saturated.
8. Never use tiny mobile buttons.
9. Never hide important prices or purchase actions.
10. Reuse the same components throughout the website.
11. Keep desktop and mobile layouts intentionally designed.
12. Preserve the original brand identity and actual product photography.

**Final objective:** A modern, colourful, trustworthy and easy-to-shop children's e-commerce experience with a consistent design system across every page.