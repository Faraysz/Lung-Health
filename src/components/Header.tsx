/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Wind, Menu, X, Heart, Shield, BookOpen, Layers } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { id: "kondisi", label: "Kondisi Paru", icon: Layers },
    { id: "edukasi", label: "Pusat Edukasi", icon: BookOpen },
    { id: "pencegahan", label: "Panduan Pencegahan", icon: Shield },
    { id: "tentang-kami", label: "Tentang Kami", icon: Heart },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-clinical-100 clinical-shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo & Brand Identity */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => {
              setActiveTab("kondisi");
              setIsMobileMenuOpen(false);
            }}
          >
            <div className="p-2.5 bg-clinical-50 text-clinical-600 rounded-2xl group-hover:bg-clinical-100 transition-colors duration-300">
              <Wind className="w-7 h-7 animate-pulse text-clinical-500" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl font-bold tracking-tight text-sage-dark hover:text-clinical-600 transition-colors">
                Lung<span className="text-clinical-600 font-extrabold">Health</span>
              </span>
              <span className="text-[10px] font-mono text-clinical-400 tracking-wider uppercase font-semibold">
                Literator Kesehatan Paru
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1 items-center bg-clinical-50/50 p-1.5 rounded-full border border-clinical-100/50">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300 ${
                    isActive 
                      ? "text-white" 
                      : "text-sage-dark/75 hover:text-clinical-600 hover:bg-clinical-50"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTabGlow"
                      className="absolute inset-0 bg-clinical-500 rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${isActive ? "text-white animate-bounce" : "text-clinical-500 group-hover:scale-110"}`} />
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Call to Action Helper Badge */}
          <div className="hidden lg:flex items-center space-x-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-clinical-100 text-clinical-800 font-mono">
              <span className="w-1.5 h-1.5 mr-1.5 rounded-full bg-clinical-600 animate-ping"></span>
              Live Edukasi
            </span>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-xl text-sage-dark hover:text-clinical-600 hover:bg-clinical-50 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-clinical-600" />
              ) : (
                <Menu className="w-6 h-6 text-sage-dark" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden border-t border-clinical-100 bg-white"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`mobile-nav-tab-${item.id}`}
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-3 w-full px-4 py-3.5 text-base font-medium rounded-xl transition-all ${
                      isActive
                        ? "bg-clinical-500 text-white shadow-sm"
                        : "text-sage-dark/80 hover:bg-clinical-50 hover:text-clinical-600"
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? "text-white" : "text-clinical-500"}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              
              <div className="pt-4 border-t border-clinical-50 px-4">
                <span className="flex items-center text-xs font-mono text-clinical-500 bg-clinical-50/70 p-2 rounded-lg">
                  <span className="w-1.5 h-1.5 mr-2 rounded-full bg-clinical-600 inline-block animate-ping"></span>
                  Layanan Advokasi & Literasi
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
