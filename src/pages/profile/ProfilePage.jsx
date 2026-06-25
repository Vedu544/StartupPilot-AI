import { useState } from "react";
import { AppLayout } from "../../layouts/AppLayout";
import { Card, CardContent } from "../../components/Card";
import { Button } from "../../components/Button";
import { Tabs } from "../../components/Tabs";
import { Badge } from "../../components/Badge";
import { User, Bell, Bookmark, Shield } from "lucide-react";

const tabs = [
  { value: "profile", label: "Profile Info" },
  { value: "preferences", label: "Preferences" },
  { value: "saved", label: "Saved Items" },
  { value: "account", label: "Account" }
];

export function ProfilePage({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState("profile");
  const [profile, setProfile] = useState({
    name: "Alex Thompson",
    email: "alex@startuppilot.ai",
    bio: "First-time founder building DocuFlow AI",
    domain: "SaaS"
  });
  const [preferences, setPreferences] = useState({
    darkMode: false,
    notifications: true,
    weeklyDigest: true,
    tips: false
  });

  return (
    <AppLayout user={user} onLogout={onLogout}>
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Profile & Settings</h1>
          <p className="text-text-muted">Manage your account and preferences</p>
        </div>

        <Card>
          <Tabs tabs={tabs} defaultTab="profile" onChange={setActiveTab} />
          <div className="p-6">
            {activeTab === "profile" && (
              <div className="space-y-6">
                <div className="flex items-center gap-6 mb-8">
                  <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-3xl font-bold text-primary">
                      {profile.name[0]}
                    </span>
                  </div>
                  <div>
                    <Button variant="secondary" size="sm">Change Avatar</Button>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-border focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-border focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2">Bio</label>
                    <textarea
                      value={profile.bio}
                      onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-border focus:ring-2 focus:ring-primary resize-none h-24"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Startup Domain</label>
                    <select
                      value={profile.domain}
                      onChange={(e) => setProfile({ ...profile, domain: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-border focus:ring-2 focus:ring-primary"
                    >
                      <option>SaaS</option>
                      <option>E-commerce</option>
                      <option>FinTech</option>
                      <option>HealthTech</option>
                      <option>EdTech</option>
                      <option>AI/ML</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button>Save Changes</Button>
                </div>
              </div>
            )}

            {activeTab === "preferences" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gray-200 flex items-center justify-center">
                      🌙
                    </div>
                    <div>
                      <p className="font-medium">Dark Mode</p>
                      <p className="text-sm text-text-muted">Use dark theme across the app</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setPreferences({ ...preferences, darkMode: !preferences.darkMode })}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      preferences.darkMode ? "bg-primary" : "bg-gray-300"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                        preferences.darkMode ? "translate-x-6" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>

                {[
                  { key: "notifications", icon: "🔔", label: "Push Notifications", desc: "Get notified about important updates" },
                  { key: "weeklyDigest", icon: "📧", label: "Weekly Digest", desc: "Receive weekly insights and tips" },
                  { key: "tips", icon: "💡", label: "Tips & Tutorials", desc: "Learn how to get the most out of StartupPilot" }
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between p-4 rounded-xl bg-gray-50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gray-200 flex items-center justify-center text-xl">
                        {item.icon}
                      </div>
                      <div>
                        <p className="font-medium">{item.label}</p>
                        <p className="text-sm text-text-muted">{item.desc}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setPreferences({ ...preferences, [item.key]: !preferences[item.key] })}
                      className={`w-12 h-6 rounded-full transition-colors ${
                        preferences[item.key] ? "bg-primary" : "bg-gray-300"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                          preferences[item.key] ? "translate-x-6" : "translate-x-0.5"
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "saved" && (
              <div className="space-y-6">
                <div className="grid md:grid-cols-3 gap-4">
                  <Card className="p-4 text-center">
                    <CardContent className="p-0">
                      <Bookmark className="w-8 h-8 text-primary mx-auto mb-2" />
                      <p className="text-2xl font-bold">5</p>
                      <p className="text-sm text-text-muted">Saved Tools</p>
                    </CardContent>
                  </Card>
                  <Card className="p-4 text-center">
                    <CardContent className="p-0">
                      <Bookmark className="w-8 h-8 text-accent mx-auto mb-2" />
                      <p className="text-2xl font-bold">3</p>
                      <p className="text-sm text-text-muted">Saved Investors</p>
                    </CardContent>
                  </Card>
                  <Card className="p-4 text-center">
                    <CardContent className="p-0">
                      <Bookmark className="w-8 h-8 text-warning mx-auto mb-2" />
                      <p className="text-2xl font-bold">8</p>
                      <p className="text-sm text-text-muted">Saved Notes</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {activeTab === "account" && (
              <div className="space-y-6">
                <Card className="p-4">
                  <CardContent className="p-0">
                    <h3 className="font-bold mb-4">Change Password</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Current Password</label>
                        <input
                          type="password"
                          placeholder="••••••••"
                          className="w-full px-4 py-3 rounded-xl border border-border focus:ring-2 focus:ring-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">New Password</label>
                        <input
                          type="password"
                          placeholder="••••••••"
                          className="w-full px-4 py-3 rounded-xl border border-border focus:ring-2 focus:ring-primary"
                        />
                      </div>
                      <Button>Update Password</Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="p-4 border-danger/30">
                  <CardContent className="p-0">
                    <h3 className="font-bold text-danger mb-2">Danger Zone</h3>
                    <p className="text-sm text-text-muted mb-4">
                      Once you delete your account, there is no going back. Please be certain.
                    </p>
                    <Button variant="danger">Delete Account</Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
