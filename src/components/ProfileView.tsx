"use client";

import { useState } from "react";
import { User, Phone, Mail, Bell, Share2, Shield, LogOut } from "lucide-react";

export default function ProfileView() {
  const [alerts, setAlerts] = useState(true);

  return (
    <div className="w-full max-w-md mx-auto p-4 pb-24 flex flex-col gap-3">
      <h2 className="text-3xl font-black text-[#15121D] px-1 mb-1">You</h2>

      {/* Profile Details List */}
      <div className="flex flex-col gap-2.5">
        <div className="p-4 rounded-[18px] bg-white border border-[#ECE9F2] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <User className="w-5 h-5 text-[#6D6979]" />
            <div>
              <p className="text-xs text-[#6D6979] font-medium">First name</p>
              <p className="text-sm font-bold text-[#15121D]">Dinanath</p>
            </div>
          </div>
          <button className="text-xs font-bold text-[#15121D] underline underline-offset-2">Change</button>
        </div>

        <div className="p-4 rounded-[18px] bg-white border border-[#ECE9F2] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-[#6D6979]" />
            <div>
              <p className="text-xs text-[#6D6979] font-medium">Your number</p>
              <p className="text-sm font-bold text-[#15121D]">+91 98765 43210</p>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-[18px] bg-white border border-[#ECE9F2] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-[#6D6979]" />
            <div>
              <p className="text-xs text-[#6D6979] font-medium">Email</p>
              <p className="text-xs text-[#6D6979]">Add email so contacts can find you</p>
            </div>
          </div>
          <button className="coy-btn px-3 py-1 rounded-full bg-white text-xs font-bold shadow-[2px_2px_0px_#15121D]">
            Add
          </button>
        </div>

        <div className="p-4 rounded-[18px] bg-white border border-[#ECE9F2] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-[#6D6979]" />
            <div>
              <p className="text-sm font-bold text-[#15121D]">Alerts</p>
              <p className="text-xs text-[#6D6979]">When someone new adds you or matches</p>
            </div>
          </div>
          <button
            onClick={() => setAlerts(!alerts)}
            className={`w-12 h-7 rounded-full p-1 border-2 border-[#15121D] transition-colors ${
              alerts ? "bg-[#FF3D81]" : "bg-[#DDD8E8]"
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white border border-[#15121D] transition-transform ${
                alerts ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        <div className="p-4 rounded-[18px] bg-white border border-[#ECE9F2] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Share2 className="w-5 h-5 text-[#6D6979]" />
            <div>
              <p className="text-sm font-bold text-[#15121D]">Invite link</p>
              <p className="text-xs text-[#6D6979] font-mono">app.getcoy.com/i/demo</p>
            </div>
          </div>
          <button className="text-xs font-bold text-[#15121D] underline underline-offset-2">Copy</button>
        </div>

        <div className="p-4 rounded-[18px] bg-white border border-[#ECE9F2] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-[#6D6979]" />
            <div>
              <p className="text-sm font-bold text-[#15121D]">Blocked</p>
              <p className="text-xs text-[#6D6979]">Nobody</p>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-4 flex items-center gap-4">
        <button className="coy-btn flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-sm font-black shadow-[3px_3px_0px_#15121D]">
          <LogOut className="w-4 h-4 text-[#15121D]" />
          <span>Log out</span>
        </button>
        <button className="text-xs font-bold text-[#D92D3A] underline">
          Delete account
        </button>
      </div>
    </div>
  );
}
