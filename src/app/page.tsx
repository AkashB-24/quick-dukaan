"use client";
import Link from "next/link";
import { SimpleForm } from "@/components/Form";
import { Store, Zap, Shield, Smartphone, TrendingUp, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 text-sm font-medium mb-6">
              <Zap className="w-4 h-4 mr-2" />
              Launch your store in 30 seconds
            </div>
            
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 dark:from-white dark:via-blue-200 dark:to-purple-200 bg-clip-text text-transparent leading-tight mb-6">
              Your Online Store
              <br />
              <span className="text-blue-600 dark:text-blue-400">Starts Here</span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
              Create beautiful, professional storefronts for your local business. 
              No coding required, completely free.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto mb-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">30s</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Setup Time</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">Free</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Forever</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">24/7</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Online</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Form Section */}
          <div className="order-2 lg:order-1">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-4">
                  <Store className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Create Your Store</h2>
                  <p className="text-gray-600 dark:text-gray-400">Get started in just a few steps</p>
                </div>
              </div>
              
              <SimpleForm
                submitLabel="🚀 Launch My Store"
                fields={[
                  { 
                    name: "name", 
                    label: "Store Name", 
                    required: true, 
                    placeholder: "e.g., Akash Electronics" 
                  },
                  { 
                    name: "phone", 
                    label: "WhatsApp Number", 
                    required: true, 
                    placeholder: "10-digit mobile number" 
                  },
                  { 
                    name: "category", 
                    label: "Business Category", 
                    required: true, 
                    placeholder: "e.g., Electronics, Grocery, Fashion" 
                  },
                ]}
                onSubmit={async (values) => {
                  const res = await fetch("/api/store", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(values),
                  });
                  const data = await res.json();
                  if (res.ok) {
                    window.location.href = `/dashboard/${data.slug}`;
                  } else {
                    alert(data.error ?? "Failed to create store");
                  }
                }}
              />
              
              <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                <div className="flex items-start">
                  <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 mr-3 flex-shrink-0" />
                  <div className="text-sm text-blue-800 dark:text-blue-200">
                    <strong>Secure & Private:</strong> Your data is protected and your store is completely private.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="order-1 lg:order-2">
            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center mr-4">
                    <Smartphone className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Mobile-First Design</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                  Your store looks perfect on all devices. Customers can browse and order seamlessly from their phones.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mr-4">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Easy Management</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                  Add products, manage orders, and track sales with our intuitive dashboard. No technical skills needed.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg flex items-center justify-center mr-4">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Customer Ready</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                  Built-in payment integration, order notifications, and customer support features to grow your business.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Selling?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Join thousands of local businesses who have already created their online presence with us.
            </p>
            <Link 
              href="#top" 
              className="inline-flex items-center px-8 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
            >
              <Store className="w-5 h-5 mr-2" />
              Create Your Store Now
            </Link>
          </div>
        </div>

        {/* Demo Link */}
        <div className="mt-8 text-center">
          <Link 
            href="/demo" 
            className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <span className="mr-2">👀</span>
            See a sample store
            <span className="ml-2">→</span>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-700 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600 dark:text-gray-400">
            <p className="text-sm">
              © 2024 Quick Dukaan. Made with ❤️ for local businesses.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
