# FileSure – Indian Company Search

FileSure is a searchable directory of Indian companies that helps users find company information using company names, CIN (Corporate Identification Number), and former company names.

The application uses a dataset of 600 Indian companies and provides fuzzy search, filters, and a clean interface for exploring company records.

## Features

- **Fuzzy Search:** Search companies by name, CIN, or former name, including approximate matches and minor spelling mistakes.
- **State Filter:** Filter companies by their registered state.
- **Status Filter:** Filter companies by company status.
- **Combined Filters:** Apply search, state, and status filters together.
- **Load More:** Display results in batches of 20.
- **Company Details:** View CIN, state, status, incorporation date, paid-up capital, and former name where available.
- **Search Statistics:** View the total number of companies, states, and company statuses represented in the dataset.
- **Responsive Design:** Works on desktop and mobile screens.
- **Error Handling:** Displays an error message if company data cannot be loaded.

## Tech Stack

- React
- Vite
- JavaScript
- CSS
- PapaParse – CSV parsing
- Fuse.js – Fuzzy search

## Dataset

The application loads company records from a CSV file stored in `public/data/companies.csv`.

The dataset contains 600 company records with information such as company name, CIN, state, incorporation date, status, and paid-up capital.

## Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/aaryan2606/filesure-search.git
   ```

2. Navigate to the project directory:

   ```bash
   cd filesure-search
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## Production Build

To create a production build:

```bash
npm run build
```

The generated production files are available in the `dist` directory.

## Repository

[GitHub – FileSure](https://github.com/aaryan2606/filesure-search)