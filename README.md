# React Components Library

A modern React components library featuring a comprehensive InputField component with advanced features and beautiful UI.

## 🚀 Live Demo

**[View Live Demo](https://react-components-adityahacks123.vercel.app)**

## ✨ Features

### InputField Component
- **Text input** with label, placeholder, helper text, error message
- **States**: disabled, invalid, loading
- **Variants**: filled, outlined, ghost
- **Sizes**: small, medium, large
- **Optional features**: clear button, password toggle
- **Theme support**: light & dark mode
- **Responsive design** with modern styling

## 🛠️ Tech Stack

- **React 18** - Latest React features
- **Styled Components** - CSS-in-JS styling
- **Lucide React** - Beautiful icons
- **Create React App** - Modern build setup

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/adityahacks123/react-components.git

# Navigate to project directory
cd react-components

# Install dependencies
npm install

# Start development server
npm start
```

## 🎯 Usage

```javascript
import InputField from './components/InputField';

// Basic usage
<InputField 
  placeholder="Enter your name"
  onChange={(e) => console.log(e.target.value)}
/>

// Advanced usage with all features
<InputField
  label="Email Address"
  placeholder="Enter your email"
  helperText="We'll never share your email"
  type="email"
  variant="filled"
  size="large"
  theme="dark"
  showClearButton={true}
  showPasswordToggle={true}
  onChange={handleChange}
/>
```

## 🎨 Component Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | string | - | Input label text |
| `placeholder` | string | - | Placeholder text |
| `helperText` | string | - | Helper text below input |
| `errorMessage` | string | - | Error message to display |
| `disabled` | boolean | false | Disable the input |
| `invalid` | boolean | false | Show error styling |
| `loading` | boolean | false | Show loading spinner |
| `variant` | 'outlined' \| 'filled' \| 'ghost' | 'outlined' | Input style variant |
| `size` | 'small' \| 'medium' \| 'large' | 'medium' | Input size |
| `theme` | 'light' \| 'dark' | 'light' | Color theme |
| `type` | string | 'text' | Input type |
| `showClearButton` | boolean | false | Show clear button |
| `showPasswordToggle` | boolean | false | Show password toggle |

## 🌟 Features Showcase

### Input Variants
- **Outlined**: Clean border style
- **Filled**: Background filled style  
- **Ghost**: Minimal underline style

### Input States
- **Normal**: Default state
- **Disabled**: Non-interactive
- **Invalid**: Error styling
- **Loading**: Spinner animation

### Input Sizes
- **Small**: Compact input
- **Medium**: Default size
- **Large**: Larger input

### Theme Support
- **Light Theme**: Clean, bright interface
- **Dark Theme**: Modern dark interface

## 🚀 Deployment

This project is deployed on Vercel. To deploy your own version:

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy to Vercel
vercel

# Or deploy to production
vercel --prod
```

## 📱 Responsive Design

The components are fully responsive and work great on:
- Desktop computers
- Tablets
- Mobile phones

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Aditya Singh**
- GitHub: [@adityahacks123](https://github.com/adityahacks123)

---

⭐ **Star this repository if you found it helpful!**
