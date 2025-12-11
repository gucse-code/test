# Finance Dashboard

A modern finance dashboard application with dark/light mode support, built with Tailwind CSS and vanilla JavaScript.

## Features

- 📊 **Key Financial Metrics**: Display revenue, expenses, profit, and profit margin
- 🌓 **Dark/Light Mode**: Toggle between dark and light themes with persistent preferences
- 📈 **Interactive Charts**: Visual representation of monthly revenue vs expenses and revenue breakdown
- 💳 **Transaction Table**: Recent transactions with categories and amounts
- 📱 **Responsive Design**: Fully responsive across desktop, tablet, and mobile devices
- ✨ **Smooth Transitions**: Animated theme changes and component animations
- 💾 **Local Storage**: Theme preference is saved and persists across sessions

## Tech Stack

- **HTML5**: Semantic markup
- **Tailwind CSS**: Utility-first CSS framework with dark mode support
- **Vanilla JavaScript**: No framework dependencies
- **Vite**: Fast build tool and development server

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Project Structure

```
├── index.html              # Main HTML file
├── src/
│   ├── index.js           # Main application entry point
│   ├── index.css          # Tailwind CSS directives and custom styles
│   ├── theme.js           # Theme management utilities
│   ├── data.js            # Sample financial data
│   └── components/
│       ├── Header.js      # Header with theme toggle
│       ├── MetricsSection.js  # Key metrics display
│       ├── ChartsSection.js   # Charts container
│       ├── TransactionsSection.js # Transaction table
│       └── Chart.js       # Chart rendering utilities
├── tailwind.config.js     # Tailwind CSS configuration
├── postcss.config.js      # PostCSS configuration
├── vite.config.js         # Vite configuration
└── package.json           # Project dependencies
```

## Features in Detail

### Dark Mode Support
- **Default to Dark**: The dashboard defaults to dark mode on initial load
- **Theme Toggle**: Click the moon/sun icon in the header to switch themes
- **Persistent Preference**: Your theme choice is saved in localStorage
- **System Preference Fallback**: Respects system color scheme preference if no saved preference exists

### Financial Metrics
The dashboard displays four key metrics with trend indicators:
- Total Revenue: $245,680 (+12.5%)
- Total Expenses: $156,420 (+5.2%)
- Net Profit: $89,260 (+18.3%)
- Profit Margin: 36.3% (+2.1%)

### Charts
- **Monthly Revenue vs Expenses**: Bar chart comparing monthly revenue and expenses
- **Revenue Breakdown**: Pie chart showing revenue distribution by category

### Responsive Layout
- **Desktop**: 4-column grid for metrics, 2-column grid for charts
- **Tablet**: 2-column grid for metrics, stacked charts
- **Mobile**: Single column layout for all sections

## Styling

### Color Scheme

#### Light Mode
- Background: Light gray (#f3f4f6)
- Cards: White with subtle shadows
- Text: Dark gray (#111827)

#### Dark Mode
- Background: Dark gray (#111827)
- Cards: Dark gray (#1f2937)
- Text: White (#ffffff)

### Transitions
All theme changes include smooth transitions with 300ms duration for a polished user experience.

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari, Chrome Mobile

## Development

### File Structure
- Components are located in `src/components/`
- Data models are in `src/data.js`
- Theme logic is in `src/theme.js`
- Main application in `src/index.js`

### Customization
- Modify financial data in `src/data.js`
- Update Tailwind colors in `tailwind.config.js`
- Add new components in `src/components/`

## License

MIT
