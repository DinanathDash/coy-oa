"use client";

import { useState } from "react";
import { User, Phone, Mail, Bell, Share2, Shield, LogOut, Check, X, Trash2, AlertTriangle } from "lucide-react";

interface ProfileViewProps {
  onReset?: () => Promise<void>;
}

export default function ProfileView({ onReset }: ProfileViewProps) {
  const [firstName, setFirstName] = useState("Alex");
  const [phoneNumber, setPhoneNumber] = useState("+91 98765 43210");
  const [email, setEmail] = useState("");
  const [alerts, setAlerts] = useState(true);
  const [copied, setCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modals state
  const [modalType, setModalType] = useState<"name" | "phone" | "email" | "blocked" | "logout" | "delete" | null>(null);
  const [tempInput, setTempInput] = useState("");
  const [blockedList, setBlockedList] = useState<string[]>([]);
  const [blockInput, setBlockInput] = useState("");

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText("https://app.getcoy.com/i/demo");
      setCopied(true);
      showToast("Invite link copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast("Link: app.getcoy.com/i/demo");
    }
  };

  const openModal = (type: "name" | "phone" | "email" | "blocked" | "logout" | "delete") => {
    if (type === "name") setTempInput(firstName);
    if (type === "phone") setTempInput(phoneNumber);
    if (type === "email") setTempInput(email);
    setModalType(type);
  };

  const closeModal = () => {
    setModalType(null);
    setTempInput("");
    setBlockInput("");
  };

  const handleSaveModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (modalType === "name") {
      if (tempInput.trim()) {
        setFirstName(tempInput.trim());
        showToast("First name updated");
      }
    } else if (modalType === "phone") {
      if (tempInput.trim()) {
        setPhoneNumber(tempInput.trim());
        showToast("Phone number updated");
      }
    } else if (modalType === "email") {
      if (tempInput.trim()) {
        setEmail(tempInput.trim());
        showToast("Email address saved");
      }
    }
    closeModal();
  };

  const handleAddBlocked = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blockInput.trim()) return;
    if (!blockedList.includes(blockInput.trim())) {
      setBlockedList((prev) => [...prev, blockInput.trim()]);
      showToast(`Blocked ${blockInput.trim()}`);
    }
    setBlockInput("");
  };

  const handleRemoveBlocked = (item: string) => {
    setBlockedList((prev) => prev.filter((b) => b !== item));
    showToast(`Unblocked ${item}`);
  };

  const handleLogout = () => {
    closeModal();
    showToast("Logged out of demo session");
  };

  const handleDeleteAccount = async () => {
    closeModal();
    if (onReset) {
      await onReset();
    }
    setFirstName("Alex");
    setPhoneNumber("+91 98765 43210");
    setEmail("");
    setBlockedList([]);
    showToast("Account reset and demo data refreshed");
  };

  return (
    <div className="w-full max-w-md mx-auto p-4 pb-24 flex flex-col gap-3 relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#15121D] text-white text-xs font-black shadow-[3px_3px_0px_#FF3D81] border border-white/20 animate-in fade-in slide-in-from-top duration-200 flex items-center gap-1.5">
          <Check className="w-3.5 h-3.5 text-[#25D366]" />
          <span>{toastMessage}</span>
        </div>
      )}

      <h2 className="text-3xl font-black text-[#15121D] px-1 mb-1">You</h2>

      {/* Profile Details List */}
      <div className="flex flex-col gap-2.5">
        {/* First Name */}
        <div className="p-4 rounded-[18px] bg-white border border-[#ECE9F2] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <User className="w-5 h-5 text-[#6D6979]" />
            <div>
              <p className="text-sm font-bold text-[#15121D]">First name</p>
              <p className="text-xs text-[#6D6979]">{firstName}</p>
            </div>
          </div>
          <button
            onClick={() => openModal("name")}
            className="text-xs font-bold text-[#15121D] underline underline-offset-2 hover:text-[#FF3D81] transition-colors"
          >
            Change
          </button>
        </div>

        {/* Phone Number */}
        <div className="p-4 rounded-[18px] bg-white border border-[#ECE9F2] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-[#6D6979]" />
            <div>
              <p className="text-sm font-bold text-[#15121D]">Your number</p>
              <p className="text-xs text-[#6D6979]">{phoneNumber}</p>
            </div>
          </div>
          <button
            onClick={() => openModal("phone")}
            className="text-xs font-bold text-[#15121D] underline underline-offset-2 hover:text-[#FF3D81] transition-colors"
          >
            Change
          </button>
        </div>

        {/* Email */}
        <div className="p-4 rounded-[18px] bg-white border border-[#ECE9F2] flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <Mail className="w-5 h-5 text-[#6D6979] shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-bold text-[#15121D]">Email</p>
              <p className="text-xs text-[#6D6979] truncate">
                {email ? email : "Add email so contacts can find you"}
              </p>
            </div>
          </div>
          <button
            onClick={() => openModal("email")}
            className="coy-btn shrink-0 px-3 py-1 rounded-full bg-white hover:bg-[#F6F4FA] text-xs font-bold shadow-[2px_2px_0px_#15121D] ml-2"
          >
            {email ? "Change" : "Add"}
          </button>
        </div>

        {/* Alerts Toggle */}
        <div className="p-4 rounded-[18px] bg-white border border-[#ECE9F2] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-[#6D6979]" />
            <div>
              <p className="text-sm font-bold text-[#15121D]">Alerts</p>
              <p className="text-xs text-[#6D6979]">When someone new adds you or matches</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              const next = !alerts;
              setAlerts(next);
              showToast(next ? "Alerts enabled" : "Alerts muted");
            }}
            className={`relative w-12 h-7 rounded-full border-2 border-[#15121D] transition-colors shrink-0 flex items-center px-0.5 box-border cursor-pointer select-none ${
              alerts ? "bg-[#FF3D81]" : "bg-[#DDD8E8]"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white border-2 border-[#15121D] shadow-[1px_1px_0px_#15121D] transition-transform duration-150 ease-out ${
                alerts ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* Invite Link */}
        <div className="p-4 rounded-[18px] bg-white border border-[#ECE9F2] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Share2 className="w-5 h-5 text-[#6D6979]" />
            <div>
              <p className="text-sm font-bold text-[#15121D]">Invite link</p>
              <p className="text-xs text-[#6D6979] font-mono">app.getcoy.com/i/demo</p>
            </div>
          </div>
          <button
            onClick={handleCopyLink}
            className={`text-xs font-bold underline underline-offset-2 transition-colors flex items-center gap-1 ${
              copied ? "text-[#0E8F48] no-underline font-black" : "text-[#15121D] hover:text-[#FF3D81]"
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Copied</span>
              </>
            ) : (
              "Copy"
            )}
          </button>
        </div>

        {/* Blocked Users */}
        <div className="p-4 rounded-[18px] bg-white border border-[#ECE9F2] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-[#6D6979]" />
            <div>
              <p className="text-sm font-bold text-[#15121D]">Blocked</p>
              <p className="text-xs text-[#6D6979]">
                {blockedList.length === 0 ? "Nobody" : `${blockedList.length} contact${blockedList.length > 1 ? "s" : ""}`}
              </p>
            </div>
          </div>
          <button
            onClick={() => openModal("blocked")}
            className="text-xs font-bold text-[#15121D] underline underline-offset-2 hover:text-[#FF3D81] transition-colors"
          >
            Manage
          </button>
        </div>
      </div>

      {/* Account Actions */}
      <div className="pt-4 flex items-center gap-4">
        <button
          onClick={() => openModal("logout")}
          className="coy-btn flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#F6F4FA] text-sm font-black shadow-[3px_3px_0px_#15121D]"
        >
          <LogOut className="w-4 h-4 text-[#15121D]" />
          <span>Log out</span>
        </button>
        <button
          onClick={() => openModal("delete")}
          className="text-xs font-bold text-[#D92D3A] underline hover:opacity-80 transition-opacity"
        >
          Delete account
        </button>
      </div>

      {/* Interactive Modal Handler */}
      {modalType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="w-full max-w-[340px] rounded-[28px] bg-white p-6 shadow-2xl text-[#15121D] relative">
            <button
              onClick={closeModal}
              className="w-8 h-8 rounded-full border-2 border-[#FF3D81] flex items-center justify-center text-[#FF3D81] hover:bg-[#FFE4EF] transition-colors absolute top-5 right-5"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
            </button>

            {/* Name / Phone / Email Edit Modal */}
            {(modalType === "name" || modalType === "phone" || modalType === "email") && (
              <form onSubmit={handleSaveModal} className="flex flex-col gap-4">
                <div>
                  <h3 className="text-xl font-black text-[#15121D] tracking-tight">
                    {modalType === "name"
                      ? "Update First Name"
                      : modalType === "phone"
                      ? "Update Phone Number"
                      : "Add Email"}
                  </h3>
                  <p className="text-xs text-[#6D6979] mt-1 font-medium">
                    {modalType === "name"
                      ? "Your first name will be shown to your mutual matches."
                      : modalType === "phone"
                      ? "Used to anonymously match with contacts who add your number."
                      : "Allow people who only have your email to match with you."}
                  </p>
                </div>

                <input
                  type={modalType === "email" ? "email" : "text"}
                  value={tempInput}
                  onChange={(e) => setTempInput(e.target.value)}
                  placeholder={
                    modalType === "name"
                      ? "Enter first name"
                      : modalType === "phone"
                      ? "+91 98765 43210"
                      : "you@example.com"
                  }
                  required
                  autoFocus
                  className="w-full h-12 px-4 rounded-[14px] bg-[#F6F4FA] text-xs sm:text-sm font-medium text-[#15121D] placeholder:text-[#A7A3B2] focus:outline-none focus:ring-2 focus:ring-[#FF3D81] box-border"
                />

                <div className="flex items-center gap-2 mt-1">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="flex-1 h-11 rounded-full bg-[#F6F4FA] text-xs font-bold text-[#6D6979] hover:text-[#15121D]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="coy-btn flex-1 h-11 rounded-full bg-[#FF3D81] text-white text-xs font-black shadow-[2px_2px_0px_#15121D] border-2 border-[#15121D]"
                  >
                    Save
                  </button>
                </div>
              </form>
            )}

            {/* Blocked List Modal */}
            {modalType === "blocked" && (
              <div className="flex flex-col gap-4">
                <div>
                  <h3 className="text-xl font-black text-[#15121D] tracking-tight">Blocked Contacts</h3>
                  <p className="text-xs text-[#6D6979] mt-1 font-medium">
                    Blocked numbers or emails can never match with you or notify you on Coy.
                  </p>
                </div>

                <form onSubmit={handleAddBlocked} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={blockInput}
                    onChange={(e) => setBlockInput(e.target.value)}
                    placeholder="Phone or email to block"
                    className="flex-1 h-11 px-3 text-xs font-medium rounded-[14px] bg-[#F6F4FA] focus:outline-none focus:ring-2 focus:ring-[#FF3D81] box-border"
                  />
                  <button
                    type="submit"
                    className="h-11 px-4 rounded-full bg-[#15121D] text-white text-xs font-black shadow-[2px_2px_0px_#15121D]"
                  >
                    Block
                  </button>
                </form>

                <div className="max-h-40 overflow-y-auto flex flex-col gap-1.5 py-1">
                  {blockedList.length === 0 ? (
                    <p className="text-xs text-[#6D6979] italic py-2 text-center">
                      No blocked contacts yet.
                    </p>
                  ) : (
                    blockedList.map((item) => (
                      <div
                        key={item}
                        className="flex items-center justify-between p-2.5 rounded-[12px] bg-[#F6F4FA] text-xs font-bold border border-[#ECE9F2]"
                      >
                        <span className="truncate">{item}</span>
                        <button
                          onClick={() => handleRemoveBlocked(item)}
                          className="text-[11px] text-[#D92D3A] underline ml-2 font-bold"
                        >
                          Unblock
                        </button>
                      </div>
                    ))
                  )}
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  className="w-full h-11 rounded-full bg-[#F6F4FA] text-xs font-bold text-[#6D6979] hover:text-[#15121D] mt-1"
                >
                  Done
                </button>
              </div>
            )}

            {/* Log Out Confirmation */}
            {modalType === "logout" && (
              <div className="flex flex-col gap-3">
                <div className="w-12 h-12 rounded-full bg-[#FFE4EF] flex items-center justify-center text-[#FF3D81] mx-auto">
                  <LogOut className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-center text-[#15121D]">Log out?</h3>
                <p className="text-xs text-center text-[#6D6979]">
                  You can log back in at any time with your verified phone number.
                </p>

                <div className="flex items-center gap-2 mt-3">
                  <button
                    onClick={closeModal}
                    className="flex-1 h-11 rounded-full bg-[#F6F4FA] text-xs font-bold text-[#6D6979] hover:text-[#15121D]"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleLogout}
                    className="coy-btn flex-1 h-11 rounded-full bg-[#15121D] text-white text-xs font-black shadow-[2px_2px_0px_#15121D]"
                  >
                    Log out
                  </button>
                </div>
              </div>
            )}

            {/* Delete Account Confirmation */}
            {modalType === "delete" && (
              <div className="flex flex-col gap-3">
                <div className="w-12 h-12 rounded-full bg-[#FFE4EF] flex items-center justify-center text-[#D92D3A] mx-auto">
                  <AlertTriangle className="w-6 h-6 text-[#D92D3A]" />
                </div>
                <h3 className="text-xl font-black text-center text-[#15121D]">Delete account?</h3>
                <p className="text-xs text-center text-[#6D6979]">
                  This will permanently delete your profile, crushes, swipes, and active matches. This action cannot be undone.
                </p>

                <div className="flex items-center gap-2 mt-3">
                  <button
                    onClick={closeModal}
                    className="flex-1 h-11 rounded-full bg-[#F6F4FA] text-xs font-bold text-[#6D6979] hover:text-[#15121D]"
                  >
                    Keep Account
                  </button>
                  <button
                    onClick={handleDeleteAccount}
                    className="coy-btn flex-1 h-11 rounded-full bg-[#D92D3A] text-white text-xs font-black shadow-[2px_2px_0px_#15121D] border-2 border-[#15121D]"
                  >
                    Delete Everything
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
