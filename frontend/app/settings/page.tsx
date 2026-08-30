import React from "react";
import { User, Bell, Shield, Paintbrush, LogOut } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="flex-1 overflow-y-auto p-8 w-full h-[calc(100vh-64px)] custom-scrollbar">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-500 mb-8">Manage your account preferences and application settings.</p>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Settings Sidebar */}
          <div className="w-full md:w-64 flex-shrink-0 space-y-1">
            <button className="w-full flex items-center gap-3 px-4 py-3 bg-gray-100 text-gray-900 rounded-xl font-medium">
              <User className="w-5 h-5" /> Account Profile
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl font-medium transition-colors">
              <Bell className="w-5 h-5" /> Notifications
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl font-medium transition-colors">
              <Shield className="w-5 h-5" /> Security & Privacy
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl font-medium transition-colors">
              <Paintbrush className="w-5 h-5" /> Appearance
            </button>
          </div>

          {/* Settings Content */}
          <div className="flex-1 space-y-6">
            
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Profile Information</h2>
              
              <div className="flex items-center gap-6 mb-8">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center border-4 border-white shadow-sm overflow-hidden">
                  <img src="https://ui-avatars.com/api/?name=Teacher&background=random" alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <div>
                  <button className="bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors mb-2">
                    Change Avatar
                  </button>
                  <p className="text-xs text-gray-500">JPG, GIF or PNG. Max size of 800K</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                    <input type="text" defaultValue="Madhur" className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                    <input type="text" defaultValue="Rastogi" className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input type="email" defaultValue="teacher@vedaai.com" className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Role / Designation</label>
                  <input type="text" defaultValue="Senior Science Educator" className="w-full border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500" />
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <button className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-6 py-2.5 rounded-xl transition-colors">
                  Save Changes
                </button>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-red-100 shadow-sm p-6">
              <h2 className="text-lg font-bold text-red-600 mb-2">Danger Zone</h2>
              <p className="text-sm text-gray-500 mb-4">Log out of your account or permanently delete your data.</p>
              <button className="flex items-center gap-2 text-red-600 font-medium hover:bg-red-50 px-4 py-2 rounded-lg transition-colors -ml-4">
                <LogOut className="w-5 h-5" /> Log out
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
