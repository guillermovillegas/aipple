"use client"

import { useState } from "react"
import Link from "next/link"
import { AppSidebar } from "@/components/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  Settings,
  Shield,
  Zap,
  Bell,
  User,
  Lock,
  Eye,
  Save,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  Globe,
  Database,
  Key,
  Mail,
  Smartphone,
  Monitor
} from "lucide-react"

export default function SettingsPage() {
  const [selectedTab, setSelectedTab] = useState<'general' | 'ai' | 'privacy' | 'integrations'>('general')
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    sms: false,
    studentProgress: true,
    systemAlerts: true,
    weeklyReports: true
  })
  const [aiSettings, setAiSettings] = useState({
    autoPersonalization: true,
    realTimeAnalysis: true,
    contentGeneration: true,
    voiceOptimization: false,
    adaptiveDifficulty: true,
    predictiveAnalytics: true
  })
  const [privacySettings, setPrivacySettings] = useState({
    dataCollection: true,
    analyticsSharing: false,
    thirdPartyAccess: false,
    studentDataRetention: '2_years',
    parentalConsent: true,
    dataEncryption: true
  })

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbPage>Settings</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
              <p className="text-gray-600">Configure your AI Learning Companion preferences and integrations</p>
            </div>
            <Button>
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>

          {/* Quick Actions */}
          <div className="grid gap-4 md:grid-cols-4">
            <Link href="/dashboard/settings/ai">
              <Card className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-blue-300">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Zap className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">AI Configuration</h3>
                      <p className="text-sm text-gray-600">Configure AI models</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/dashboard/settings/privacy">
              <Card className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-green-300">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <Shield className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Privacy & Security</h3>
                      <p className="text-sm text-gray-600">Data protection settings</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/dashboard/settings/integrations">
              <Card className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-purple-300">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Globe className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Integrations</h3>
                      <p className="text-sm text-gray-600">Third-party services</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Card className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-orange-300">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Bell className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Notifications</h3>
                    <p className="text-sm text-gray-600">Alert preferences</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Settings Tabs */}
          <div className="space-y-6">
            <div className="flex gap-2 border-b">
              <Button
                variant={selectedTab === 'general' ? 'default' : 'ghost'}
                onClick={() => setSelectedTab('general')}
              >
                General
              </Button>
              <Button
                variant={selectedTab === 'ai' ? 'default' : 'ghost'}
                onClick={() => setSelectedTab('ai')}
              >
                AI Settings
              </Button>
              <Button
                variant={selectedTab === 'privacy' ? 'default' : 'ghost'}
                onClick={() => setSelectedTab('privacy')}
              >
                Privacy
              </Button>
              <Button
                variant={selectedTab === 'integrations' ? 'default' : 'ghost'}
                onClick={() => setSelectedTab('integrations')}
              >
                Integrations
              </Button>
            </div>

            {selectedTab === 'general' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="w-5 h-5" />
                      Profile Settings
                    </CardTitle>
                    <CardDescription>
                      Manage your account and profile information
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" defaultValue="Dr. Sarah Johnson" />
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" defaultValue="sarah.johnson@school.edu" />
                      </div>
                      <div>
                        <Label htmlFor="school">School/Organization</Label>
                        <Input id="school" defaultValue="Lincoln Elementary School" />
                      </div>
                      <div>
                        <Label htmlFor="role">Role</Label>
                        <Input id="role" defaultValue="Mathematics Teacher" />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        placeholder="Tell us about yourself..."
                        defaultValue="Experienced mathematics educator with a passion for using technology to enhance student learning."
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="w-5 h-5" />
                      Notification Preferences
                    </CardTitle>
                    <CardDescription>
                      Choose how you want to be notified about important events
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="email-notifications">Email Notifications</Label>
                        <p className="text-sm text-gray-600">Receive updates via email</p>
                      </div>
                      <Switch
                        id="email-notifications"
                        checked={notifications.email}
                        onCheckedChange={(checked) =>
                          setNotifications(prev => ({ ...prev, email: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="push-notifications">Push Notifications</Label>
                        <p className="text-sm text-gray-600">Browser push notifications</p>
                      </div>
                      <Switch
                        id="push-notifications"
                        checked={notifications.push}
                        onCheckedChange={(checked) =>
                          setNotifications(prev => ({ ...prev, push: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="sms-notifications">SMS Notifications</Label>
                        <p className="text-sm text-gray-600">Text message alerts</p>
                      </div>
                      <Switch
                        id="sms-notifications"
                        checked={notifications.sms}
                        onCheckedChange={(checked) =>
                          setNotifications(prev => ({ ...prev, sms: checked }))
                        }
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="student-progress">Student Progress Alerts</Label>
                        <p className="text-sm text-gray-600">Notifications about student achievements</p>
                      </div>
                      <Switch
                        id="student-progress"
                        checked={notifications.studentProgress}
                        onCheckedChange={(checked) =>
                          setNotifications(prev => ({ ...prev, studentProgress: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="system-alerts">System Alerts</Label>
                        <p className="text-sm text-gray-600">Important system notifications</p>
                      </div>
                      <Switch
                        id="system-alerts"
                        checked={notifications.systemAlerts}
                        onCheckedChange={(checked) =>
                          setNotifications(prev => ({ ...prev, systemAlerts: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="weekly-reports">Weekly Reports</Label>
                        <p className="text-sm text-gray-600">Weekly summary reports</p>
                      </div>
                      <Switch
                        id="weekly-reports"
                        checked={notifications.weeklyReports}
                        onCheckedChange={(checked) =>
                          setNotifications(prev => ({ ...prev, weeklyReports: checked }))
                        }
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {selectedTab === 'ai' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="w-5 h-5" />
                      AI Model Configuration
                    </CardTitle>
                    <CardDescription>
                      Configure how AI models are used in your learning environment
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="auto-personalization">Auto Personalization</Label>
                        <p className="text-sm text-gray-600">Automatically adapt content based on student performance</p>
                      </div>
                      <Switch
                        id="auto-personalization"
                        checked={aiSettings.autoPersonalization}
                        onCheckedChange={(checked) =>
                          setAiSettings(prev => ({ ...prev, autoPersonalization: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="real-time-analysis">Real-time Analysis</Label>
                        <p className="text-sm text-gray-600">Analyze student engagement during live sessions</p>
                      </div>
                      <Switch
                        id="real-time-analysis"
                        checked={aiSettings.realTimeAnalysis}
                        onCheckedChange={(checked) =>
                          setAiSettings(prev => ({ ...prev, realTimeAnalysis: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="content-generation">Content Generation</Label>
                        <p className="text-sm text-gray-600">AI-generated quizzes and study materials</p>
                      </div>
                      <Switch
                        id="content-generation"
                        checked={aiSettings.contentGeneration}
                        onCheckedChange={(checked) =>
                          setAiSettings(prev => ({ ...prev, contentGeneration: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="voice-optimization">Voice Optimization</Label>
                        <p className="text-sm text-gray-600">Optimize voice cloning and text-to-speech</p>
                      </div>
                      <Switch
                        id="voice-optimization"
                        checked={aiSettings.voiceOptimization}
                        onCheckedChange={(checked) =>
                          setAiSettings(prev => ({ ...prev, voiceOptimization: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="adaptive-difficulty">Adaptive Difficulty</Label>
                        <p className="text-sm text-gray-600">Automatically adjust content difficulty</p>
                      </div>
                      <Switch
                        id="adaptive-difficulty"
                        checked={aiSettings.adaptiveDifficulty}
                        onCheckedChange={(checked) =>
                          setAiSettings(prev => ({ ...prev, adaptiveDifficulty: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="predictive-analytics">Predictive Analytics</Label>
                        <p className="text-sm text-gray-600">Predict student performance and learning needs</p>
                      </div>
                      <Switch
                        id="predictive-analytics"
                        checked={aiSettings.predictiveAnalytics}
                        onCheckedChange={(checked) =>
                          setAiSettings(prev => ({ ...prev, predictiveAnalytics: checked }))
                        }
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>AI Performance Metrics</CardTitle>
                    <CardDescription>
                      Monitor AI model performance and usage
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600 mb-2">94.2%</div>
                        <p className="text-sm text-gray-600">Average Accuracy</p>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600 mb-2">0.45s</div>
                        <p className="text-sm text-gray-600">Avg Response Time</p>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600 mb-2">98.7%</div>
                        <p className="text-sm text-gray-600">Success Rate</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {selectedTab === 'privacy' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      Data Privacy Settings
                    </CardTitle>
                    <CardDescription>
                      Control how student and system data is collected and used
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="data-collection">Data Collection</Label>
                        <p className="text-sm text-gray-600">Collect anonymous usage data for improvements</p>
                      </div>
                      <Switch
                        id="data-collection"
                        checked={privacySettings.dataCollection}
                        onCheckedChange={(checked) =>
                          setPrivacySettings(prev => ({ ...prev, dataCollection: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="analytics-sharing">Analytics Sharing</Label>
                        <p className="text-sm text-gray-600">Share anonymized analytics with educational researchers</p>
                      </div>
                      <Switch
                        id="analytics-sharing"
                        checked={privacySettings.analyticsSharing}
                        onCheckedChange={(checked) =>
                          setPrivacySettings(prev => ({ ...prev, analyticsSharing: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="third-party-access">Third-party Access</Label>
                        <p className="text-sm text-gray-600">Allow third-party integrations access to data</p>
                      </div>
                      <Switch
                        id="third-party-access"
                        checked={privacySettings.thirdPartyAccess}
                        onCheckedChange={(checked) =>
                          setPrivacySettings(prev => ({ ...prev, thirdPartyAccess: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="parental-consent">Parental Consent</Label>
                        <p className="text-sm text-gray-600">Require parental consent for student data collection</p>
                      </div>
                      <Switch
                        id="parental-consent"
                        checked={privacySettings.parentalConsent}
                        onCheckedChange={(checked) =>
                          setPrivacySettings(prev => ({ ...prev, parentalConsent: checked }))
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="data-encryption">Data Encryption</Label>
                        <p className="text-sm text-gray-600">Encrypt all stored data</p>
                      </div>
                      <Switch
                        id="data-encryption"
                        checked={privacySettings.dataEncryption}
                        onCheckedChange={(checked) =>
                          setPrivacySettings(prev => ({ ...prev, dataEncryption: checked }))
                        }
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Data Retention Policy</CardTitle>
                    <CardDescription>
                      How long different types of data are retained
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span>Student Progress Data</span>
                        <select
                          value={privacySettings.studentDataRetention}
                          onChange={(e) =>
                            setPrivacySettings(prev => ({ ...prev, studentDataRetention: e.target.value }))
                          }
                          className="px-3 py-1 border border-gray-300 rounded-md text-sm"
                        >
                          <option value="1_year">1 Year</option>
                          <option value="2_years">2 Years</option>
                          <option value="5_years">5 Years</option>
                          <option value="indefinite">Indefinite</option>
                        </select>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>AI Generated Content</span>
                        <span className="text-sm text-gray-600">3 Years</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>System Logs</span>
                        <span className="text-sm text-gray-600">6 Months</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {selectedTab === 'integrations' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Globe className="w-5 h-5" />
                      Connected Services
                    </CardTitle>
                    <CardDescription>
                      Manage integrations with third-party educational platforms
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Database className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold">Google Classroom</h4>
                            <p className="text-sm text-gray-600">Sync assignments and grades</p>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800">Connected</Badge>
                      </div>

                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                            <Mail className="w-5 h-5 text-green-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold">Microsoft Teams</h4>
                            <p className="text-sm text-gray-600">Virtual classroom integration</p>
                          </div>
                        </div>
                        <Badge className="bg-gray-100 text-gray-800">Not Connected</Badge>
                      </div>

                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                            <Smartphone className="w-5 h-5 text-purple-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold">Canvas LMS</h4>
                            <p className="text-sm text-gray-600">Learning management system</p>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-800">Connected</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>API Keys & Tokens</CardTitle>
                    <CardDescription>
                      Manage API keys for external service integrations
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <Key className="w-5 h-5 text-gray-600" />
                          <div>
                            <h4 className="font-semibold">ElevenLabs API Key</h4>
                            <p className="text-sm text-gray-600">Voice cloning and synthesis</p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          <RefreshCw className="w-4 h-4 mr-2" />
                          Regenerate
                        </Button>
                      </div>

                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <Key className="w-5 h-5 text-gray-600" />
                          <div>
                            <h4 className="font-semibold">Google Gemini API Key</h4>
                            <p className="text-sm text-gray-600">AI model access</p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          <RefreshCw className="w-4 h-4 mr-2" />
                          Regenerate
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>

          {/* Save Changes */}
          <div className="flex justify-end pt-6 border-t">
            <div className="flex gap-4">
              <Button variant="outline">
                <RefreshCw className="w-4 h-4 mr-2" />
                Reset to Defaults
              </Button>
              <Button>
                <Save className="w-4 h-4 mr-2" />
                Save All Changes
              </Button>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
