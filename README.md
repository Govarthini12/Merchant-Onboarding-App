# Merchant Onboarding App

A comprehensive web application for merchant onboarding and management, built with React and Tailwind CSS. This platform streamlines the process of onboarding merchants to payment service providers (PSPs) and managing their payment gateway integrations.

## 🚀 Features

### For Merchants
- **Easy Onboarding Process**: Step-by-step registration and verification
- **Dashboard**: View transaction history, payment analytics, and account status
- **Payment Gateway Integration**: Seamless integration with multiple payment providers
- **Real-time Notifications**: Stay updated on transaction status and account changes
- **Secure Authentication**: Login and authentication system for merchant access

### For Payment Service Providers (PSP)
- **PSP Dashboard**: Manage multiple merchant accounts from a centralized dashboard
- **Application Review**: Review and approve/reject merchant onboarding applications
- **Analytics & Reporting**: Track merchant performance and transaction volumes
- **Processing Management**: Monitor and manage payment processing status

### General Features
- **Responsive Design**: Fully responsive UI that works on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean and intuitive interface built with Tailwind CSS
- **Modal Components**: Interactive modals for processing and review workflows
- **Welcome Screen**: Engaging landing page with pricing and about us information
- **Global State Management**: Efficient state management using React Context API

## 🛠️ Tech Stack

- **Frontend Framework**: React.js
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Routing**: React Router (implied from page structure)
- **Build Tool**: Create React App

## 📁 Project Structure

```
trunova-platform/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── ProcessingModal.js
│   │   └── ReviewModal.js
│   ├── pages/
│   │   ├── WelcomeScreen.js
│   │   ├── AboutUsPage.js
│   │   ├── PricingPage.js
│   │   ├── MerchantLogin.js
│   │   ├── MerchantOnboarding.js
│   │   ├── MerchantDashboard.js
│   │   ├── PSPlogin.js
│   │   ├── PSPDashboard.js
│   │   └── PaymentGateway.js
│   ├── context/
│   │   └── AppContext.js
│   ├── styles/
│   │   └── GlobalStyles.js
│   ├── utils/
│   │   └── constants.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
└── README.md
```

## 🚦 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Govarthini12/Merchant-Onboarding-App.git
```

2. Navigate to the project directory:
```bash
cd Merchant-Onboarding-App/trunova-platform
```

3. Install dependencies:
```bash
npm install
```

4. Start the development server:
```bash
npm start
```

5. Open your browser and visit:
```
http://localhost:3000
```

## 📜 Available Scripts

### `npm start`
Runs the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### `npm test`
Launches the test runner in interactive watch mode.

### `npm run build`
Builds the app for production to the `build` folder. It correctly bundles React in production mode and optimizes the build for the best performance.

### `npm run eject`
**Note: this is a one-way operation. Once you `eject`, you can't go back!**

## 🔧 Configuration

### Tailwind CSS Configuration

The project uses Tailwind CSS for styling. Configuration can be modified in `tailwind.config.js`.

### Environment Variables

Create a `.env` file in the root directory for environment-specific configurations:

```env
REACT_APP_API_URL=your_api_url_here
REACT_APP_PAYMENT_GATEWAY_KEY=your_payment_gateway_key
```

## 🎨 Key Components

### Pages

- **WelcomeScreen**: Landing page with introduction and call-to-action
- **AboutUsPage**: Information about the platform and its features
- **PricingPage**: Pricing plans and subscription options
- **MerchantLogin**: Authentication page for merchants
- **MerchantOnboarding**: Multi-step onboarding form for new merchants
- **MerchantDashboard**: Main dashboard for merchant users
- **PSPlogin**: Authentication page for PSP administrators
- **PSPDashboard**: Administrative dashboard for PSPs
- **PaymentGateway**: Payment processing interface

### Components

- **Header**: Navigation header component
- **ProcessingModal**: Modal for displaying processing status
- **ReviewModal**: Modal for reviewing applications and transactions

## 🔐 Authentication Flow

1. Users can log in as either a Merchant or PSP
2. Each user type has its own dedicated dashboard
3. Role-based access control ensures proper authorization

## 📊 State Management

The application uses React Context API for global state management:
- User authentication state
- Merchant onboarding progress
- Application review status
- Payment processing states

## 🌐 Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Hosting Platform

The build folder can be deployed to various hosting platforms:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Firebase Hosting

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/your-feature-name`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some feature'`)
5. Push to the branch (`git push origin feature/your-feature-name`)
6. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Authors

- **Govarthini12** - [GitHub Profile](https://github.com/Govarthini12)

## 📧 Contact

For questions or support, please contact:
- Email: your.email@example.com
- GitHub Issues: [Project Issues](https://github.com/Govarthini12/Merchant-Onboarding-App/issues)

## 🙏 Acknowledgments

- React.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- All contributors who have helped improve this project

## 🔄 Version History

- **v1.0.0** (Current)
  - Initial release
  - Basic merchant onboarding functionality
  - PSP dashboard implementation
  - Payment gateway integration

## 📸 Screenshots

*Add screenshots of your application here to showcase the UI*

## 🚧 Roadmap

- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Email notification system
- [ ] Document upload and verification
- [ ] API integration with major payment gateways
- [ ] Mobile app development
- [ ] Enhanced security features

---

**Made with ❤️ by Govarthini12**
