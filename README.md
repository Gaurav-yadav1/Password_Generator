# 🔐 Password Generator

A modern, responsive password generator built with React and Vite. Generate secure passwords with customizable length and character options.

![Password Generator](https://img.shields.io/badge/React-19.1.1-blue) ![Vite](https://img.shields.io/badge/Vite-7.1.2-646CFF) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-38B2AC) ![License](https://img.shields.io/badge/License-MIT-green) ![Version](https://img.shields.io/badge/Version-0.0.0-orange)

## ✨ Features

- **Customizable Length**: Generate passwords from 6 to 100 characters
- **Character Options**: Include numbers (0-9) and special characters (!@#$%^&*-_+=[]{}~`)
- **One-Click Copy**: Copy generated passwords to clipboard instantly
- **Real-time Generation**: Passwords update automatically as you change settings
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Modern UI**: Clean, dark-themed interface with Tailwind CSS
- **Secure Generation**: Uses Math.random() for password generation
- **Accessibility**: Proper labels and keyboard navigation support

## 🚀 Quick Start

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/passwordgenerator.git
cd passwordgenerator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎯 How to Use

1. **Adjust Length**: Use the slider to set your desired password length (6-100 characters)
2. **Enable Numbers**: Check the "Numbers" checkbox to include digits (0-9)
3. **Enable Special Characters**: Check the "Characters" checkbox to include special symbols (!@#$%^&*-_+=[]{}~`)
4. **Copy Password**: Click the "Copy" button to copy the generated password to your clipboard
5. **Auto-Generation**: Passwords are automatically generated when you change any settings

## 🏗️ Tech Stack

- **React 19.1.1** - Frontend framework
- **Vite 7.1.2** - Build tool and development server
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **ESLint** - Code linting and formatting

## 📁 Project Structure

```
passwordgenerator/
├── public/
│   └── vite.svg
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Application styles
│   ├── main.jsx         # Application entry point
│   ├── index.css        # Global styles
│   └── assets/
│       └── react.svg
├── package.json
├── package-lock.json
├── tailwind.config.js
├── vite.config.js
├── postcss.config.js
├── eslint.config.js
└── README.md
```

## 🔧 Customization

### Adding New Character Sets

To add new character sets, modify the `passwordGenerator` function in `src/App.jsx`:

```javascript
let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
if (numberAllowed) str += "0123456789"
if (charAllowed) str += "!@#$%^&*-_+=[]{}~`"
// Add your custom character set here
// Example: if (uppercaseAllowed) str += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
```

### Modifying Password Length Range

To change the minimum or maximum password length, update the range input in `src/App.jsx`:

```javascript
<input 
  type="range"
  min={6}        // Change minimum length here
  max={100}      // Change maximum length here
  value={length}
  className='cursor-pointer flex-1 md:flex-none'
  onChange={(e) => {setLength(e.target.value)}}
/>
```

### Styling

The project uses Tailwind CSS for styling. Modify the classes in `App.jsx` to change the appearance:

- Background: `bg-gray-800`
- Text color: `text-orange-500`
- Button styling: `bg-blue-700`
- Container: `w-11/12 md:w-3/4 lg:w-1/2 xl:w-2/5`

### Adding New Features

The app uses React hooks for state management:
- `useState` for component state
- `useCallback` for performance optimization
- `useEffect` for side effects
- `useRef` for DOM manipulation

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🔒 Security Note

This password generator uses `Math.random()` for password generation. For production use in security-critical applications, consider using a cryptographically secure random number generator like `crypto.getRandomValues()`.

### Upgrading to Cryptographically Secure Random Generation

To enhance security, you can replace the `Math.random()` implementation with `crypto.getRandomValues()`:

```javascript
const passwordGenerator = useCallback(() => {
  let pass = ""
  let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
  if (numberAllowed) str += "0123456789"
  if (charAllowed) str += "!@#$%^&*-_+=[]{}~`"

  const array = new Uint32Array(length)
  crypto.getRandomValues(array)
  
  for (let i = 0; i < length; i++) {
    pass += str[array[i] % str.length]
  }
  
  setPassword(pass)
}, [length, numberAllowed, charAllowed, setPassword])
```

## 📸 Screenshots

![Password Generator Interface](https://via.placeholder.com/800x400/1f2937/ffffff?text=Password+Generator+Interface)

*Clean, modern interface with dark theme and responsive design*

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy with zero configuration

### Netlify
1. Build the project: `npm run build`
2. Deploy the `dist` folder to [Netlify](https://netlify.com)

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add deploy script to package.json: `"deploy": "gh-pages -d dist"`
3. Run: `npm run build && npm run deploy`

## 🙏 Acknowledgments

- Built with [Vite](https://vitejs.dev/) for fast development
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Powered by [React](https://reactjs.org/)
- Icons and badges from [Shields.io](https://shields.io/)

---

**Happy Password Generating! 🔐✨**

*Made with ❤️ using React and Vite*
