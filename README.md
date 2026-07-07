# Base64 PDF Viewer

A tiny web application that extracts Base64-encoded PDF documents from a CSV file and lets you preview or download them.

This project has no real-world purpose; it was built primarily as an excuse to experiment with the new [`Attachment`](https://ui.shadcn.com/docs/components/base/attachment) component from shadcn/ui while building something mildly useful along the way.


## Features

- Import a CSV file containing Base64-encoded PDF data
- Automatically detect the PDF and filename columns
- Preview PDFs directly in the browser
- Download individual PDFs
- Download all extracted PDFs as a ZIP archive
- Client-side processing (no server upload required)


## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui
- Papa Parse
- JSZip


## How It Works

The application reads a CSV file and attempts to detect:

- A column containing Base64-encoded PDF data (either raw Base64 or Data URI format)
- An optional filename column

Each row is converted into a PDF that can be previewed or downloaded.


## Running Locally

```bash
npm install
npm run dev
```

Then open:

```
http://localhost:3000
```


## Disclaimer

This is a small experimental project created for learning and UI experimentation. It's intentionally lightweight and isn't intended to be a production-ready document management solution.