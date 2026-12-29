This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Edit slide content in `components/slides.tsx` and slideshow controls in `components/slideshow.tsx`.
Update `whatsappGroup` in `components/slides.tsx` to change the RSVP link.
Place images in `public/images`; for example, `public/images/cake.jpg` is available at `/images/cake.jpg`.

The cover appears all at once, and other headings appear automatically. Click or tap the page, or use the next arrow, to reveal the remaining items and then advance to the next slide. On a phone, turn it sideways to view the 16:9 slides.

The public-domain pen clip art is [Ballpoint Pen by algotruneman](https://openclipart.org/detail/189817/ballpoint-pen).

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on GitHub Pages

In the repository's **Settings → Pages**, choose **GitHub Actions** as the source. Push to `main` to build and publish the site; the Actions tab shows deployment progress. The workflow builds a static export with the repository name as its URL prefix. Local development continues to use `npm run dev` at the root URL.

GitHub Pages is public and does not provide a shared password. Photos, party details and the WhatsApp invite link will be visible to anyone.
