# MediTre Health Center - Healthcare Website

A modern, fully responsive healthcare website built with React, Vite, and styled-components.

## 🏗️ Project Structure

```
doctorlife/
├── src/
│   ├── components/
│   │   ├── Navbar/
│   │   │   ├── Navbar.jsx          # Navigation bar component
│   │   │   └── Nav.css             # Navbar styling
│   │   ├── Home/
│   │   │   ├── Hero.jsx            # Hero section with CTA
│   │   │   ├── HeroStyles.js       # Hero styled components
│   │   │   ├── About.jsx           # About us section
│   │   │   ├── AboutStyles.js      # About styled components
│   │   │   ├── Services.jsx        # Services showcase
│   │   │   ├── ServicesStyles.js   # Services styled components
│   │   │   ├── Doctors.jsx         # Doctor profiles
│   │   │   ├── DoctorsStyles.js    # Doctors styled components
│   │   │   ├── Blog.jsx            # Latest blog posts
│   │   │   ├── BlogStyles.js       # Blog styled components
│   │   │   ├── Contact.jsx         # Contact form
│   │   │   └── ContactStyles.js    # Contact styled components
│   │   └── Footer/
│   │       ├── Footer.jsx          # Footer component
│   │       └── FooterStyles.js     # Footer styled components
│   ├── pages/
│   │   └── Home.jsx                # Main home page
│   ├── data/
│   │   ├── doctors.js              # Doctor data
│   │   ├── services.js             # Services data
│   │   └── blogs.js                # Blog posts data
│   ├── styles/
│   │   └── GlobalStyles.js         # Global styled-components
│   ├── App.jsx                     # Main app component
│   ├── App.css                     # App styles
│   ├── main.jsx                    # React entry point
│   └── index.css                   # Global CSS
├── public/                         # Static assets
├── package.json                    # Dependencies and scripts
├── vite.config.js                  # Vite configuration
└── README.md                       # This file
```

## 📋 Features

- ✅ **Fully Responsive Design** - Mobile, tablet, and desktop optimized
- ✅ **Multiple Sections**:
  - Hero section with call-to-action
  - About us with key features
  - Services showcase
  - Doctor profiles with ratings
  - Blog section with posts
  - Contact form
  - Footer with links and social media
- ✅ **Modern Styling** - Styled-components with smooth animations
- ✅ **Bootstrap Integration** - Responsive grid system
- ✅ **React Icons** - Beautiful and customizable icons
- ✅ **Fast Performance** - Built with Vite

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project:
```bash
cd doctorlife
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173/
```

## 🏗️ Build for Production

To create a production build:
```bash
npm run build
```

To preview the build:
```bash
npm run preview
```

## 📦 Dependencies

- **React** - UI library
- **React Bootstrap** - Bootstrap components for React
- **Styled-components** - CSS-in-JS styling
- **React Icons** - Icon library
- **Bootstrap** - CSS framework
- **Vite** - Build tool and development server

## 🎨 Color Scheme

- **Primary Color**: `#1f2278` (Dark Blue)
- **Secondary Color**: `#0284c7` (Light Blue)
- **Accent Color**: `#f97316` (Orange)
- **Light Background**: `#f9f9f1` (Off-white)

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px to 1199px
- **Mobile**: Below 768px

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📝 Component Documentation

### Hero Component
- Eye-catching hero section with large heading
- Animated entrance effects
- Call-to-action button

### Services Component
- 6 healthcare services displayed in a card grid
- Each service includes icon, title, and description
- Hover effects for interactivity

### Doctors Component
- Professional doctor profiles with images
- Specialty, experience, and rating information
- Responsive grid layout

### Blog Component
- Latest blog posts in card format
- Category badges and publication dates
- Author information

### Contact Component
- Contact form for inquiries
- Contact information display
- Operating hours

## 🎯 Future Enhancements

- [ ] Add appointment booking system
- [ ] Implement doctor search and filtering
- [ ] Add patient testimonials section
- [ ] Create admin dashboard for content management
- [ ] Add multi-language support
- [ ] Integrate email service for form submissions
- [ ] Add online consultation feature

## 📄 License

This project is open source and available under the MIT License.

## 👥 Support

For questions or issues, please reach out to:
- 📧 Email: info@meditrehealth.com
- 📞 Phone: (+963) 997 987 219

---

Built with ❤️ for better healthcare
