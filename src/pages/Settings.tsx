import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { LanguageSelect } from "@/components/ui/language-select";
import { ArrowLeft, Bell, Moon, MapPin, Mic, HelpCircle, Shield, FileText } from "lucide-react";

export default function Settings() {
  const navigate = useNavigate();
  const [language, setLanguage] = useState("en");
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [location, setLocation] = useState(true);
  const [voice, setVoice] = useState(true);

  return (
    <AppLayout showBottomNav={false} showVoiceFAB={false}>
      <div className="sticky top-0 z-20 bg-background border-b border-border">
        <div className="flex items-center p-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="mr-3"><ArrowLeft className="h-5 w-5" /></Button>
          <h1 className="font-heading text-lg font-semibold">Settings</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        <div className="bg-card rounded-xl border border-border p-4 space-y-4">
          <h2 className="font-semibold text-sm text-muted-foreground uppercase">Preferences</h2>
          <div className="flex items-center justify-between py-2"><div className="flex items-center gap-3"><Bell className="h-5 w-5 text-muted-foreground" /><span>Notifications</span></div><Switch checked={notifications} onCheckedChange={setNotifications} /></div>
          <div className="flex items-center justify-between py-2"><div className="flex items-center gap-3"><Moon className="h-5 w-5 text-muted-foreground" /><span>Dark Mode</span></div><Switch checked={darkMode} onCheckedChange={setDarkMode} /></div>
          <div className="flex items-center justify-between py-2"><div className="flex items-center gap-3"><MapPin className="h-5 w-5 text-muted-foreground" /><span>Location Services</span></div><Switch checked={location} onCheckedChange={setLocation} /></div>
          <div className="flex items-center justify-between py-2"><div className="flex items-center gap-3"><Mic className="h-5 w-5 text-muted-foreground" /><span>Voice Assistant</span></div><Switch checked={voice} onCheckedChange={setVoice} /></div>
        </div>

        <div className="bg-card rounded-xl border border-border p-4">
          <h2 className="font-semibold text-sm text-muted-foreground uppercase mb-4">Language</h2>
          <LanguageSelect value={language} onValueChange={setLanguage} className="w-full" />
        </div>

        <div className="bg-card rounded-xl border border-border divide-y divide-border">
          {[{ icon: HelpCircle, label: "Help & Support" }, { icon: Shield, label: "Privacy Policy" }, { icon: FileText, label: "Terms of Service" }].map((item, i) => (
            <button key={i} className="flex items-center gap-3 w-full p-4 hover:bg-muted/50"><item.icon className="h-5 w-5 text-muted-foreground" /><span>{item.label}</span></button>
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground pt-4">Agriconnect v1.0.0</p>
      </div>
    </AppLayout>
  );
}
