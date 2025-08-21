# Resume Maker 📄

A modern, responsive resume builder with live preview and PDF download functionality. Built with vanilla HTML, CSS, and JavaScript for easy deployment on GitHub Pages.

![Resume Maker Preview](https://img.shields.io/badge/Demo-Live-success?style=for-the-badge)
[![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-blue?style=for-the-badge&logo=github)](https://pages.github.com/)
[![A4 PDF](https://img.shields.io/badge/PDF-A4%20Format-red?style=for-the-badge)](https://github.com/)

## 🌟 Live Demo

**[Try the Resume Maker Live →](https://yourusername.github.io/resume-maker)**

*Replace `yourusername` with your GitHub username after deployment*

## ✨ Features

- **Split-screen Layout**: Input form on the left, live preview on the right
- **Real-time Preview**: See changes instantly as you type
- **PDF Download**: Generate and download professional PDF resumes
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional design with beautiful color scheme
- **Dynamic Sections**: Add/remove multiple work experiences, education, and projects
- **No Backend Required**: Runs entirely in the browser
- **GitHub Pages Ready**: Easy deployment and hosting

## 🎨 Design

The application uses a modern purple gradient color palette:
- Primary: `#A294F9`
- Secondary: `#CDC1FF`
- Light: `#E5D9F2`
- Background: `#F5EFFF`

## 🚀 Deploy to GitHub Pages

### Quick Deployment (5 minutes)

1. **Create New Repository** on GitHub
   - Repository name: `resume-maker` (or your choice)
   - Set to **Public** (required for free GitHub Pages)

2. **Upload Files**
   - Upload: `index.html`, `styles.css`, `script.js`, `README.md`
   - Commit changes

3. **Enable GitHub Pages**
   - Go to Settings → Pages
   - Source: Deploy from branch `main`
   - Folder: `/ (root)`
   - Click Save

4. **Access Your Site**
   - Live at: `https://yourusername.github.io/resume-maker`
   - Usually live within 2-5 minutes

**📋 [Detailed Deployment Guide](deploy.md)**

### Option 2: Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/resume-maker.git
   cd resume-maker
   ```

2. **Open in browser**
   ```bash
   # Simply open index.html in your web browser
   # Or use a local server (optional)
   python -m http.server 8000
   # Then visit http://localhost:8000
   ```

## 📋 Usage

1. **Fill in your details** in the left panel:
   - Personal Information (name, email, phone, etc.)
   - Professional Summary
   - Work Experience (add multiple positions)
   - Education (add multiple degrees)
   - Skills (comma-separated)
   - Projects (optional)

2. **Watch the live preview** update in real-time on the right panel

3. **Download your resume** as PDF using the download button

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Semantic structure
- **CSS3**: Modern styling with Grid and Flexbox
- **Vanilla JavaScript**: Dynamic functionality
- **html2pdf.js**: Client-side PDF generation

### Key Features Implementation
- **Live Preview**: Event listeners on form inputs trigger real-time updates
- **Dynamic Sections**: JavaScript functions to add/remove experience, education, and projects
- **Responsive Design**: CSS Grid and media queries for all screen sizes
- **PDF Generation**: html2pdf.js library converts HTML to downloadable PDF
- **Form Validation**: Client-side validation for required fields

### File Structure
```
resume-maker/
├── index.html          # Main HTML structure
├── styles.css          # All styling and responsive design
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🎯 Customization

### Modify Colors
Edit the CSS variables in `styles.css`:
```css
/* Update these color values */
:root {
  --primary-color: #A294F9;
  --secondary-color: #CDC1FF;
  --light-color: #E5D9F2;
  --background-color: #F5EFFF;
}
```

### Add New Sections
1. Add HTML form fields in `index.html`
2. Add preview structure in the right panel
3. Add JavaScript functions in `script.js` to handle updates
4. Style the new elements in `styles.css`

### Modify Resume Layout
Edit the preview HTML structure in `index.html` and corresponding CSS in `styles.css`.

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above (side-by-side layout)
- **Tablet**: 768px - 1023px (stacked layout)
- **Mobile**: Below 768px (optimized for touch)

## 🔧 Browser Support

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the project
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 💡 Tips for Best Results

1. **Keep descriptions concise**: Use bullet points and action verbs
2. **Use consistent formatting**: Follow the same style throughout
3. **Quantify achievements**: Include numbers and metrics when possible
4. **Proofread carefully**: Check for typos and grammar errors before downloading
5. **Test on mobile**: Ensure your content looks good on all devices

## 🆘 Troubleshooting

### PDF Download Issues
- Ensure your browser allows downloads
- Try a different browser if PDF generation fails
- Check console for any JavaScript errors

### Mobile Display Issues
- Clear browser cache and refresh
- Try landscape mode on smaller screens
- Zoom out if content appears cut off

## 📞 Support

If you encounter any issues or have questions, please [open an issue](https://github.com/yourusername/resume-maker/issues) on GitHub.

---

**Built with ❤️ for job seekers everywhere** 