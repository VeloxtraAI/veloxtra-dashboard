# Veloxtra Dashboard

A modern, full-featured dashboard for Veloxtra (Voice AI Agency for Car Dealerships) built with Next.js 14+ App Router, TypeScript, and Tailwind CSS.

## Features

### Core Functionality
- **Units Management** - Complete vehicle inventory system with CRUD operations
- **Parts Management** - Parts inventory with stock tracking and low stock alerts
- **Appointments** - Service appointment scheduling and management
- **Dashboard** - Overview with statistics, recent activity, and quick actions

### Technical Features
- 🎨 Modern, responsive UI with Tailwind CSS
- 🔄 Full CRUD operations for all entities
- 💾 localStorage persistence (easily replaceable with API)
- 🔍 Advanced filtering and search
- 📊 Sortable tables
- 🎯 Type-safe with TypeScript
- 🚀 Next.js 14+ App Router
- 📱 Mobile-responsive design
- 🔔 Toast notifications
- ✅ Form validation

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd veloxtra-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
veloxtra-dashboard/
├── src/
│   ├── app/                     # Next.js App Router pages
│   │   ├── (dashboard)/         # Dashboard route group
│   │   │   ├── layout.tsx       # Dashboard layout with sidebar
│   │   │   ├── page.tsx         # Redirect to /dashboard
│   │   │   ├── dashboard/       # Dashboard home
│   │   │   ├── units/           # Units (vehicles) pages
│   │   │   ├── parts/           # Parts pages
│   │   │   └── appointments/    # Appointments pages
│   │   ├── layout.tsx           # Root layout
│   │   └── page.tsx             # Root page (redirects)
│   │
│   ├── components/
│   │   ├── ui/                  # Reusable UI components
│   │   │   ├── Badge.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Textarea.tsx
│   │   │   ├── Table.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Toast.tsx
│   │   │   └── Loading.tsx
│   │   │
│   │   ├── layout/              # Layout components
│   │   │   ├── Sidebar.tsx
│   │   │   └── TopBar.tsx
│   │   │
│   │   ├── units/               # Units feature components
│   │   ├── parts/               # Parts feature components
│   │   └── appointments/        # Appointments feature components
│   │
│   ├── hooks/                   # Custom React hooks
│   │   ├── useLocalStorage.ts   # localStorage hook
│   │   ├── useUnits.ts          # Units CRUD operations
│   │   ├── useParts.ts          # Parts CRUD operations
│   │   ├── useAppointments.ts   # Appointments CRUD operations
│   │   └── useToast.ts          # Toast notifications
│   │
│   ├── lib/                     # Utilities and constants
│   │   ├── utils.ts             # Utility functions
│   │   ├── constants.ts         # App constants
│   │   └── mockData.ts          # Mock data
│   │
│   └── types/                   # TypeScript type definitions
│       ├── index.ts
│       ├── unit.ts
│       ├── part.ts
│       └── appointment.ts
│
├── public/                      # Static assets
├── tailwind.config.ts           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
└── next.config.ts               # Next.js configuration
```

## Key Technologies

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Utilities**: clsx, tailwind-merge, class-variance-authority

## Features by Section

### Units (Vehicle Inventory)
- Create, read, update, delete vehicles
- Filter by condition, type, status
- Search across VIN, stock number, make, model
- Sortable table columns
- Detailed vehicle specifications
- Price and inventory value tracking

### Parts (Inventory)
- Create, read, update, delete parts
- Track stock levels (in stock, reserved, available)
- Low stock alerts and warnings
- Filter by category, condition, status
- Compatibility tracking
- Reorder level management

### Appointments (Service Scheduling)
- Create, read, update, delete appointments
- Customer and vehicle information
- Service type and priority tracking
- Status management workflow
- Today's appointments highlighting
- Urgent appointment indicators
- Technician assignment

### Dashboard
- Statistics cards (units, inventory value, low stock, appointments)
- Recent units overview
- Low stock alerts
- Today's appointments
- Quick action buttons

## Data Persistence

Currently uses localStorage for data persistence. The architecture is designed for easy migration to a REST API:

1. Update the custom hooks (`useUnits`, `useParts`, `useAppointments`)
2. Replace localStorage calls with API calls
3. Add loading and error states
4. No changes needed to components or pages

## Customization

### Colors
Edit `tailwind.config.ts` to customize the color scheme.

### Navigation
Edit `src/lib/constants.ts` to modify navigation items.

### Mock Data
Edit `src/lib/mockData.ts` to customize initial data.

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Code Organization

- **Components**: Organized by feature (units, parts, appointments)
- **Hooks**: Custom hooks for data management
- **Types**: TypeScript definitions for all entities
- **Utils**: Shared utility functions
- **Constants**: Application-wide constants

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is proprietary software for Veloxtra.

## Support

For support, contact the development team.
