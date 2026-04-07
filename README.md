# Cancel DO Dashboard — React App

A production-ready React web application for analyzing and tracking order cancellations. Built with Vite, React 18, and vanilla CSS.

## Features

- **File Upload**: Drag-and-drop Excel file upload with XLSX parsing
- **KPI Cards**: Display total cancellations, most common reason, affected customers & SKUs
- **Reason Analysis**: Horizontal bar chart showing top cancel reasons
- **Daily Trends**: SVG chart with period selection (7/14/30 days)
- **Data Table**: Searchable, filterable table with pagination (20 rows/page)
- **Reason Badges**: Color-coded badges based on cancellation reason
- **Responsive Design**: Mobile-friendly dark theme interface
- **Real-time Updates**: Live timestamp and dynamic filtering

## Project Structure

```
cancel-do-dashboard/
├── src/
│   ├── components/
│   │   ├── App.jsx
│   │   ├── Dashboard.jsx
│   │   ├── UploadZone.jsx
│   │   ├── KPICards.jsx
│   │   ├── ReasonChart.jsx
│   │   ├── DailyChart.jsx
│   │   ├── DataTable.jsx
│   │   └── ReasonBadge.jsx
│   ├── styles/
│   │   ├── index.css
│   │   ├── app.css
│   │   └── components/
│   │       ├── uploadZone.css
│   │       ├── kpiCards.css
│   │       ├── reasonChart.css
│   │       ├── dailyChart.css
│   │       ├── dataTable.css
│   │       ├── reasonBadge.css
│   │       └── dashboard.css
│   ├── utils/
│   │   └── dataParser.js
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
├── .gitignore
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js 14+ and npm

### Local Development

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm preview
```

## Excel File Format

The app expects Excel files with:
- **Header Row**: Row 5 (index 4)
- **Data Rows**: From row 5 onwards
- **Required Columns**:
  - `Date` — Cancellation date
  - `Delivery ID` — Order number
  - `Customer` — Customer name
  - `ItemName` — Product SKU
  - `DO Cancel Reason` — Reason for cancellation

Example:
```
Row 1-4: [Empty or metadata]
Row 5:   Date | Delivery ID | Customer | ItemName | DO Cancel Reason
Row 6+:  2024-01-15 | DO-001 | PT XYZ | SKU-123 | Inventory tidak akurat
```

## Usage

1. **Upload File**: Click or drag-drop an Excel file (.xlsx, .xls)
2. **View KPIs**: See total cancellations and top metrics
3. **Analyze Trends**: Check daily cancellation patterns
4. **Filter Data**: Use period selector, search, and reason filter
5. **Pagination**: Navigate through detailed data table
6. **Reset**: Click "Ganti File" to upload a new file

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI (optional)
npm install -g vercel

# Deploy
vercel
```

The app will be built with `npm run build` and served from the `dist` directory.

### Static Hosting

The app is a static React SPA. Deploy the `dist/` folder to any static hosting:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Firebase Hosting

## Styling

The app uses a dark theme with green accent colors:
- Background: `#0d1117`
- Surface: `#161b22`
- Accent: `#3fb950`
- Text: `#e6edf3`

Fonts:
- **Body**: DM Sans
- **UI/Numbers**: Space Mono

All colors and fonts are defined as CSS variables in `src/styles/index.css`.

## Browser Support

- Chrome/Edge 88+
- Firefox 78+
- Safari 12+

## Performance

- Code splitting with Vite
- CSS animations with GPU acceleration
- Optimized SVG chart rendering
- Lazy file parsing with FileReader API

## License

SSN (Sunpride) — Order Fulfillment Analytics
