# RecycleHub - Recycling Marketplace Platform

A comprehensive recycling marketplace web application built with React, TypeScript, and Tailwind CSS.

## Overview

RecycleHub is a platform where:
- **Individuals** can sell recyclable materials and earn money
- **Drivers** collect materials from individuals
- **Admins** manage the entire operation
- **Factories** purchase processed materials in bulk

## Features

### For Individuals
- Submit pickup requests with photos and estimated weight
- Track request status (Pending, Approved, Completed, Rejected)
- View earnings history
- Dashboard with statistics

### For Drivers
- View assigned pickups on a daily basis
- Get directions and contact information
- Complete pickups with actual weight and photos
- Track earnings

### For Admins
- Review and approve/reject pickup requests
- Assign drivers to approved requests
- Manage material types and pricing
- Track inventory
- View analytics and reports

### For Factories
- Browse processed materials marketplace
- Add materials to cart
- Place bulk orders
- Track order status and delivery

## Pages Included

### Public Pages
- **Landing Page** - Hero section, how it works, materials pricing, testimonials, FAQ
- **Login Page** - Multi-role authentication
- **Registration Page** - 3-step registration process with role selection

### Individual Dashboard
- Dashboard with earnings overview
- Submit Pickup Request (4-step process)
- Request History with filters

### Admin Dashboard
- Overview dashboard with charts
- Review Requests (approve/reject with bulk actions)
- Assign Drivers
- Manage Materials
- Inventory Management

### Driver Dashboard
- Daily pickups view
- Complete Pickup form
- Earnings tracker

### Factory Dashboard
- Material Marketplace with filters
- Shopping Cart
- Orders tracking

## Design System

### Colors
- **Primary Green**: #2D6A4F
- **White**: #FFFFFF
- **Light Gray**: #F8F9FA
- **Dark Gray**: #212529
- **Accent Blue**: #0077B6

### Components
- Responsive navigation bar
- Sidebar with role-based menu
- Reusable stat cards
- Data tables with sorting/filtering
- Modal dialogs
- Toast notifications
- Charts and graphs
- Form components with validation

## Technologies Used

- **React** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Shadcn/UI** - Component library
- **Lucide React** - Icons
- **Recharts** - Data visualization
- **React Router** - Navigation
- **Sonner** - Toast notifications
- **date-fns** - Date formatting

## Quick Start Demo

Use these credentials to test different roles:

- **Individual**: user@email.com / any password
- **Admin**: admin@recyclehub.com / any password
- **Driver**: driver@recyclehub.com / any password
- **Factory**: factory@email.com / any password

## Project Structure

```
/
├── App.tsx                      # Main app with routing
├── components/
│   ├── Navbar.tsx              # Navigation bar
│   ├── DashboardLayout.tsx     # Layout wrapper for dashboards
│   ├── StatCard.tsx            # Reusable statistics card
│   ├── LandingPage.tsx         # Public landing page
│   ├── LoginPage.tsx           # Authentication
│   ├── RegistrationPage.tsx    # User registration
│   ├── IndividualDashboard.tsx # Individual user dashboard
│   ├── SubmitPickupRequest.tsx # Pickup request form
│   ├── RequestHistory.tsx      # Request history view
│   ├── AdminDashboard.tsx      # Admin overview
│   ├── ReviewRequests.tsx      # Admin request review
│   ├── AssignDriver.tsx        # Driver assignment
│   ├── ManageMaterials.tsx     # Material management
│   ├── Inventory.tsx           # Inventory tracking
│   ├── DriverDashboard.tsx     # Driver overview
│   ├── CompletePickup.tsx      # Pickup completion
│   ├── DriverEarnings.tsx      # Driver earnings
│   ├── FactoryMarketplace.tsx  # Factory shopping
│   ├── FactoryCart.tsx         # Shopping cart
│   ├── FactoryOrders.tsx       # Order tracking
│   └── ui/                     # Shadcn UI components
└── styles/
    └── globals.css             # Global styles
```

## Features Highlights

### Responsive Design
- Desktop, tablet, and mobile optimized
- Collapsible sidebar on desktop
- Mobile-friendly navigation

### Interactive Elements
- Real-time earnings calculator
- Drag & drop file upload
- Interactive charts and graphs
- Sortable/filterable tables
- Multi-step forms with progress indicators

### User Experience
- Toast notifications for actions
- Loading states
- Empty states
- Error handling
- Confirmation dialogs
- Tooltips and help text

## Accessibility
- High contrast text
- Keyboard navigation support
- Screen reader friendly
- Clear focus states
- Semantic HTML

## Future Enhancements

This is a frontend prototype. To make it production-ready, you would need:

1. **Backend Integration**
   - User authentication and authorization
   - Database for users, requests, materials, orders
   - File upload and storage
   - Payment processing
   - Real-time notifications

2. **Additional Features**
   - SMS/Email notifications
   - Map integration for driver routes
   - Real-time chat support
   - Mobile app versions
   - Admin analytics dashboard
   - Payment gateway integration

3. **Supabase Integration**
   - User authentication
   - Database tables for all entities
   - Real-time subscriptions
   - File storage for images
   - Row-level security

## License

This is a demo project created for educational purposes.
