# Acaso Student Marketplace

Build a complete mobile application MVP for **Acaso**, a student-exclusive second-hand marketplace.

I am providing one image of my existing Acaso home-page design. Use it as the primary visual reference for the entire application.

### DESIGN INSTRUCTIONS
* Reproduce the design language of the reference image.
* Maintain its green and white colour palette.
* Use Poppins typography.
* Maintain consistent spacing, rounded corners, buttons and icon styles.
* Extend the same visual identity across every screen.
* Do not redesign the reference screen or introduce a different design style.

### CREATE THESE SCREENS

**1. Welcome and Authentication**
* Welcome screen.
* Student registration.
* Login.
* Forgot password.

**2. Student Onboarding**
* Full name.
* Email.
* Institution.
* Course of study.
* Academic level (100–500).
* Student verification status.

**3. Home and Product Discovery**
* Personalised greeting.
* Search bar.
* Product categories.
* Recommended products.
* Two-column product grid.
* Product images, names, prices and conditions.
* Notifications.
* Bottom navigation: Home, Profile, Orders and Cart.

**4. Product Details**
* Product images.
* Product description.
* Price in Nigerian Naira.
* Product condition.
* Seller information.
* Institution and academic-level eligibility.
* Add to Cart and Buy buttons.

**5. Create Product Listing**
* Upload product image.
* Product name.
* Description.
* Category.
* Price.
* Condition.
* Intended academic level.
* Institution availability.
* Publish listing button.

Only verified students can publish listings.

**6. Cart and Orders**
* Cart items.
* Quantity and order summary.
* Simulated checkout.
* Order confirmation.
* Order history and status.

**7. AI Shopping Assistant**
* Conversational chat interface.
* Product discovery through natural-language questions.
* Product recommendation cards.
* Prepare for future AI integration.

**8. Student Profile**
* Student information.
* Institution.
* Academic level.
* Listed products.
* Orders.
* Account settings.

### CORE MARKETPLACE RULES

Implement the following purchase restrictions:

* Students can purchase from their own institution by default.
* Cross-institution purchases are restricted unless the seller selects All Institutions.
* Academic-level restrictions must be respected.
* Display an explanation when a student is not eligible to purchase an item.
* Unverified students cannot publish listings.

### MVP FUNCTIONALITY

Prioritise working navigation, product browsing, product details, sample student accounts, listing creation, cart interactions and purchase eligibility checks.

Use realistic sample products and student data where necessary.

Prepare the application for Supabase authentication, database and storage integration.

### IMPORTANT

This is a hackathon MVP, not a fully developed commercial application.

Prioritise functional demonstrations over unnecessary features.

Build all requested screens using reusable components and a consistent design system.

Do not spend time on advanced animations, complex payment integrations or features outside the MVP scope.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/b4935c4b-aa71-4b5d-bd11-a2fc26ffeb98).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
