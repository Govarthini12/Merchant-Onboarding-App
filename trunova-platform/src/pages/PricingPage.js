import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  CheckCircle,
  XCircle,
  ArrowLeft,
  Zap,
  Sun,
  Moon,
  Menu,
  X,
  Clock
} from 'lucide-react';

const PricingPage = () => {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [billingCycle, setBillingCycle] = useState('monthly');

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const pricingPlans = [
    {
      name: "Starter",
      monthlyPrice: "₹999",
      yearlyPrice: "₹9,999",
      description: "Perfect for small businesses starting with digital payments",
      features: [
        { text: "Up to 500 transactions/month", included: true },
        { text: "Basic analytics dashboard", included: true },
        { text: "Email support", included: true },
        { text: "Standard security", included: true },
        { text: "UPI & Card payments", included: true },
        { text: "API access", included: false },
        { text: "Priority support", included: false },
        { text: "Custom reporting", included: false },
      ],
      color: "blue",
      gradient: "from-blue-500 to-blue-600"
    },
    {
      name: "Professional",
      monthlyPrice: "₹2,999",
      yearlyPrice: "₹29,999",
      description: "For growing businesses with advanced payment needs",
      features: [
        { text: "Up to 5,000 transactions/month", included: true },
        { text: "Advanced analytics", included: true },
        { text: "Priority email & chat support", included: true },
        { text: "Enhanced security", included: true },
        { text: "All payment methods", included: true },
        { text: "Full API access", included: true },
        { text: "Custom webhooks", included: true },
        { text: "Multi-user access", included: false },
      ],
      color: "purple",
      gradient: "from-purple-500 to-purple-600",
      popular: true
    },
    {
      name: "Enterprise",
      monthlyPrice: "Custom",
      yearlyPrice: "Custom",
      description: "For large organizations with custom requirements",
      features: [
        { text: "Unlimited transactions", included: true },
        { text: "Custom analytics dashboard", included: true },
        { text: "24/7 dedicated support", included: true },
        { text: "Maximum security & compliance", included: true },
        { text: "All payment methods + custom", included: true },
        { text: "Full API + SDK access", included: true },
        { text: "Multi-user with RBAC", included: true },
        { text: "Custom integrations", included: true },
      ],
      color: "teal",
      gradient: "from-teal-500 to-teal-600"
    }
  ];

  const featuresComparison = [
    { name: "Monthly Transactions", starter: "500", professional: "5,000", enterprise: "Unlimited" },
    { name: "Payment Methods", starter: "UPI, Cards", professional: "All methods", enterprise: "All + Custom" },
    { name: "Support", starter: "Email", professional: "Priority", enterprise: "24/7 Dedicated" },
    { name: "API Access", starter: "Limited", professional: "Full", enterprise: "Full + SDK" },
    { name: "Security Level", starter: "Standard", professional: "Enhanced", enterprise: "Maximum" },
    { name: "Users", starter: "1", professional: "3", enterprise: "Unlimited" },
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark bg-gray-900 text-white' : 'bg-gradient-to-b from-gray-50 to-white text-gray-900'}`}>
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <button onClick={() => navigate('/')} className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </button>
          </div>
          
          <div className="flex items-center space-x-4">
            <button onClick={toggleDarkMode} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Transparent Pricing</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Choose the perfect plan for your business. All plans include our core features with no hidden fees.
          </p>
          
          {/* Billing Toggle */}
          <div className="inline-flex items-center p-1 bg-gray-100 dark:bg-gray-800 rounded-lg mt-8">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-md font-medium transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-white dark:bg-gray-700 shadow'
                  : 'text-gray-600 dark:text-gray-400'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-md font-medium transition-all ${
                billingCycle === 'yearly'
                  ? 'bg-white dark:bg-gray-700 shadow'
                  : 'text-gray-600 dark:text-gray-400'
              }`}
            >
              Yearly <span className="text-green-500 ml-1">(Save 16%)</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 transition-all duration-300 hover:scale-105 ${
                plan.popular
                  ? 'ring-2 ring-purple-500 shadow-2xl'
                  : darkMode
                    ? 'bg-gray-800/50 border border-gray-700'
                    : 'bg-white border border-gray-200 shadow-lg'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">{plan.description}</p>
                <div className="mb-4">
                  <span className="text-5xl font-bold">
                    {billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400 ml-2">
                    {plan.monthlyPrice !== 'Custom' && (billingCycle === 'monthly' ? '/month' : '/year')}
                  </span>
                </div>
                {plan.monthlyPrice !== 'Custom' && billingCycle === 'yearly' && (
                  <div className="text-green-500 font-medium">Save ₹{(parseInt(plan.monthlyPrice.replace(/[^0-9]/g, '')) * 12 - parseInt(plan.yearlyPrice.replace(/[^0-9]/g, ''))).toLocaleString('en-IN')}</div>
                )}
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    {feature.included ? (
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-gray-300 dark:text-gray-600 mr-3 mt-0.5 flex-shrink-0" />
                    )}
                    <span className={feature.included ? '' : 'text-gray-400 dark:text-gray-500'}>{feature.text}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => navigate(plan.name === 'Enterprise' ? '/' : '/apply-now')}
                className={`w-full py-3.5 rounded-lg font-semibold transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white hover:shadow-lg hover:scale-105'
                    : darkMode
                      ? 'bg-gray-700 text-white hover:bg-gray-600'
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
              </button>
            </div>
          ))}
        </div>

        {/* Features Comparison Table */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Compare Features</h2>
          <div className={`overflow-x-auto rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
            <table className="w-full">
              <thead>
                <tr className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <th className="py-4 px-6 text-left font-semibold">Feature</th>
                  <th className="py-4 px-6 text-center font-semibold">Starter</th>
                  <th className="py-4 px-6 text-center font-semibold">Professional</th>
                  <th className="py-4 px-6 text-center font-semibold">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {featuresComparison.map((feature, index) => (
                  <tr key={index} className={`border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <td className="py-4 px-6 font-medium">{feature.name}</td>
                    <td className="py-4 px-6 text-center">{feature.starter}</td>
                    <td className="py-4 px-6 text-center">{feature.professional}</td>
                    <td className="py-4 px-6 text-center">{feature.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                q: "Can I change my plan later?",
                a: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately."
              },
              {
                q: "Is there a setup fee?",
                a: "No, there are no setup fees for any of our plans. You only pay the monthly subscription."
              },
              {
                q: "Do you offer discounts for non-profits?",
                a: "Yes, we offer special pricing for registered non-profit organizations. Contact our sales team."
              },
              {
                q: "What payment methods do you accept?",
                a: "We accept all major credit cards, UPI, net banking, and offer bank transfers for yearly payments."
              }
            ].map((faq, index) => (
              <div key={index} className={`p-6 rounded-xl ${darkMode ? 'bg-gray-800/50' : 'bg-gray-50'}`}>
                <h3 className="font-semibold mb-2">{faq.q}</h3>
                <p className="text-gray-600 dark:text-gray-400">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className={`inline-block p-1 rounded-2xl ${darkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
            <div className={`px-8 py-6 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-white'}`}>
              <h3 className="text-2xl font-bold mb-4">Still have questions?</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Our team is here to help you choose the right plan for your business needs.
              </p>
              <button
                onClick={() => navigate('/')}
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                Contact Sales Team
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingPage;