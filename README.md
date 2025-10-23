# Classic Password Generator

![React](https://img.shields.io/badge/React-18.2.0-blue?logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.3.3-green?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow)

A sleek and interactive **Random Password Generator** built with **React.js** and **Tailwind CSS**.  
Generate strong passwords of customizable length with a modern, animated UI experience.

---

## Features

- 🎲 **Random Password Generation**: Uppercase, lowercase letters and numbers.  
- 🔤 **Animated Loading Screen**: Fun random alphabet animation before the main app loads.  
- 📋 **Copy to Clipboard**: Copy the password with a single click.  
- 🔧 **Customizable Length**: Password length adjustable between **8** and **30** characters.  
- ✨ **Responsive Design**: Works on desktop and mobile devices.  
- 🎨 **Tailwind CSS Styling**: Clean and vibrant UI with smooth animations.

---

## Demo

https://rpg-saurav.netlify.app/

---

## Installation

1. **Clone the repository:**


git clone https://github.com/imsauraav/RANDOM-PASSWORD-GENERATOR-REACT.git
cd password-generator


<img width="993" height="372" alt="image" src="https://github.com/user-attachments/assets/ef049641-23c5-44ac-9f94-7d38832941a9" />


## Usage

1. Wait for the animated loading screen to finish.  
2. Adjust password length using `+` and `–` buttons.  
3. Click **Generate Password** to create a new password.  
4. Click the **clipboard icon** to copy the password.  
5. A confirmation message `Copied! 🎉` appears when copied successfully.

---

## Tech Stack

- **Frontend:** React.js, Tailwind CSS  
- **Icons:** react-icons (FaClipboard)  
- **Animations:** Tailwind CSS utilities


## Customization

- **Password Characters:** Edit `chars` in `handlePasswordGenerate()` to include symbols.  
- **Loading Animation:** Modify the `alphabet` array or animation speed in `useEffect`.  
- **Theme:** Adjust Tailwind classes for colors, fonts, or animations.

---

## Contributing

1. Fork the repository  
2. Create a branch (`git checkout -b feature-name`)  
3. Commit your changes (`git commit -m "Add feature"`)  
4. Push to the branch (`git push origin feature-name`)  
5. Open a Pull Request

