import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import { CodeBlock } from "@/components/code-block";
import { firebaseInitCode, npmInstallCode, signInCode, signUpCode } from "@/lib/firebase-config-code";
import { Terminal, Mail, FileCode2, UserPlus, LogIn, ExternalLink } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <main className="container mx-auto px-4 py-12 sm:px-6 lg:py-20">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tight mb-4 text-primary">
            Firebase Auth Setup Guide
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            A step-by-step guide to enabling Email/Password authentication in your Next.js project.
          </p>
        </header>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-4" defaultValue="step-1">
            <AccordionItem value="step-1" className="border-none">
              <Card className="overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <AccordionTrigger className="p-6 text-lg font-medium hover:no-underline text-left">
                  <div className="flex items-center gap-4">
                    <div className="bg-accent text-accent-foreground p-3 rounded-lg">
                      <Mail className="h-6 w-6" />
                    </div>
                    <span>Step 1: Enable Email/Password Sign-In</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="px-6 pb-6 border-t pt-6">
                    <p className="text-muted-foreground mb-4">
                      First, you need to enable the Email/Password sign-in provider in your Firebase project console.
                    </p>
                    <ol className="list-decimal list-inside space-y-2 mb-6 text-sm text-muted-foreground">
                      <li>Go to the Firebase Console and open your project.</li>
                      <li>Select <strong>Authentication</strong> from the left menu.</li>
                      <li>Click on the <strong>Sign-in method</strong> tab.</li>
                      <li>Select <strong>Email/Password</strong> from the list of providers.</li>
                      <li>Enable the provider and click <strong>Save</strong>.</li>
                    </ol>
                    <Button asChild>
                      <a href="https://console.firebase.google.com/" target="_blank" rel="noopener noreferrer">
                        Go to Firebase Console
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </AccordionContent>
              </Card>
            </AccordionItem>
            
            <AccordionItem value="step-2" className="border-none">
                <Card className="overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <AccordionTrigger className="p-6 text-lg font-medium hover:no-underline text-left">
                        <div className="flex items-center gap-4">
                            <div className="bg-accent text-accent-foreground p-3 rounded-lg">
                                <Terminal className="h-6 w-6" />
                            </div>
                            <span>Step 2: Install the Firebase SDK</span>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent>
                        <div className="px-6 pb-6 border-t pt-6">
                            <p className="text-muted-foreground mb-4">
                                Add the Firebase SDK to your project using your favorite package manager. This command installs all the necessary Firebase modules.
                            </p>
                            <CodeBlock code={npmInstallCode} lang="bash" />
                        </div>
                    </AccordionContent>
                </Card>
            </AccordionItem>

            <AccordionItem value="step-3" className="border-none">
                <Card className="overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <AccordionTrigger className="p-6 text-lg font-medium hover:no-underline text-left">
                        <div className="flex items-center gap-4">
                            <div className="bg-accent text-accent-foreground p-3 rounded-lg">
                                <FileCode2 className="h-6 w-6" />
                            </div>
                            <span>Step 3: Initialize Firebase</span>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent>
                        <div className="px-6 pb-6 border-t pt-6">
                            <p className="text-muted-foreground mb-4">
                                Create a file to initialize Firebase in your application. Replace the placeholder values with your actual Firebase project configuration. For security, it's highly recommended to use environment variables for these keys.
                            </p>
                            <CodeBlock code={firebaseInitCode} lang="typescript" />
                        </div>
                    </AccordionContent>
                </Card>
            </AccordionItem>

            <AccordionItem value="step-4" className="border-none">
                <Card className="overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <AccordionTrigger className="p-6 text-lg font-medium hover:no-underline text-left">
                        <div className="flex items-center gap-4">
                            <div className="bg-accent text-accent-foreground p-3 rounded-lg">
                                <UserPlus className="h-6 w-6" />
                            </div>
                            <span>Step 4: Implement Auth Methods</span>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent>
                        <div className="px-6 pb-6 space-y-8 border-t pt-6">
                            <div>
                                <h4 className="font-semibold text-base mb-2 flex items-center gap-2">
                                    <UserPlus className="h-5 w-5 text-primary" />
                                    Create New Users
                                </h4>
                                <p className="text-muted-foreground mb-4">
                                    Use `createUserWithEmailAndPassword` to handle new user registrations in your app.
                                </p>
                                <CodeBlock code={signUpCode} lang="typescript" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-base mb-2 flex items-center gap-2">
                                    <LogIn className="h-5 w-5 text-primary" />
                                    Sign In Existing Users
                                </h4>
                                <p className="text-muted-foreground mb-4">
                                    Use `signInWithEmailAndPassword` to log in existing users with their credentials.
                                </p>
                                <CodeBlock code={signInCode} lang="typescript" />
                            </div>
                        </div>
                    </AccordionContent>
                </Card>
            </AccordionItem>
          </Accordion>
        </div>
      </main>
    </div>
  );
}
