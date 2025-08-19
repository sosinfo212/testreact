import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
                <p className="text-muted-foreground">Manage your account settings and set e-mail preferences.</p>
            </div>
            <Separator />
            <Card>
                <CardHeader>
                    <CardTitle>Account</CardTitle>
                    <CardDescription>Manage your account preferences.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="language">Language</Label>
                        <Select>
                            <SelectTrigger id="language" className="w-[280px]">
                                <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="en">English</SelectItem>
                                <SelectItem value="es">Español</SelectItem>
                                <SelectItem value="fr">Français</SelectItem>
                            </SelectContent>
                        </Select>
                        <p className="text-sm text-muted-foreground">This is the language that will be used in the dashboard.</p>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Checkbox id="dark-mode" />
                        <Label htmlFor="dark-mode" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                           Use dark mode system-wide
                        </Label>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Notifications</CardTitle>
                    <CardDescription>Configure how you receive notifications.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                     <div className="flex flex-col space-y-4">
                        <div className="flex flex-row items-center justify-between rounded-lg border p-4">
                            <div className="space-y-0.5">
                                <Label className="text-base">Communication emails</Label>
                                <p className="text-sm text-muted-foreground">
                                    Receive emails about your account activity.
                                </p>
                            </div>
                            <Checkbox defaultChecked />
                        </div>
                        <div className="flex flex-row items-center justify-between rounded-lg border p-4">
                            <div className="space-y-0.5">
                                <Label className="text-base">Marketing emails</Label>
                                <p className="text-sm text-muted-foreground">
                                    Receive emails about new products, features, and more.
                                </p>
                            </div>
                            <Checkbox />
                        </div>
                         <div className="flex flex-row items-center justify-between rounded-lg border p-4">
                            <div className="space-y-0.5">
                                <Label className="text-base">Social emails</Label>
                                <p className="text-sm text-muted-foreground">
                                    Receive emails for friend requests, follows, and more.
                                </p>
                            </div>
                            <Checkbox />
                        </div>
                    </div>
                     <div className="flex justify-end">
                        <Button>Save Preferences</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
